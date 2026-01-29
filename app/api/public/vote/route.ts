import { NextResponse } from 'next/server'
import { prisma } from '../../../../lib/db'
import { publish } from '../../../../lib/pubsub'
import { getClientIp, hashIp } from '../../../../lib/ip'
import { getRedisClient } from '../../../../lib/redis'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { publicUserId, candidateId, awardId, deviceFingerprint } = body
    if (!candidateId || !awardId) return NextResponse.json({ error: 'Invalid' }, { status: 400 })

    const redis = getRedisClient()
    const dateKey = new Date().toISOString().slice(0,10)

    // per-user daily limit (if verified user provided)
    if (publicUserId) {
      const user = await prisma.publicUser.findUnique({ where: { id: publicUserId } })
      if (!user || !user.verified) return NextResponse.json({ error: 'Unverified user' }, { status: 403 })
      const userKey = `vote:limit:${awardId}:user:${publicUserId}:${dateKey}`
      const setUser = await redis.set(userKey, '1', { NX: true, EX: 24 * 60 * 60 })
      if (!setUser) return NextResponse.json({ error: 'Rate limit reached for user' }, { status: 429 })
    }

    // per-device daily limit (optional but recommended)
    if (deviceFingerprint) {
      const devKey = `vote:limit:${awardId}:device:${deviceFingerprint}:${dateKey}`
      const setDev = await redis.set(devKey, '1', { NX: true, EX: 24 * 60 * 60 })
      if (!setDev) return NextResponse.json({ error: 'Rate limit reached for device' }, { status: 429 })
    }

    // fallback: per-IP limit
    const ip = getClientIp(req)
    const ipHash = hashIp(ip)
    const ipKey = `vote:limit:${awardId}:ip:${ipHash}:${dateKey}`
    const setIp = await redis.set(ipKey, '1', { NX: true, EX: 24 * 60 * 60 })
    if (!setIp) return NextResponse.json({ error: 'Rate limit reached for IP' }, { status: 429 })

    const v = await prisma.publicVote.create({ data: { publicUserId, candidateId, awardId, ipHash, deviceFingerprint } })

    const counts = await prisma.publicVote.groupBy({ by: ['candidateId'], where: { awardId }, _count: { candidateId: true } })

    // publish via Redis so SSE subscribers on any instance receive it
    await publish({ type: 'public_vote', awardId, counts })

    return NextResponse.json({ ok: true, v })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
