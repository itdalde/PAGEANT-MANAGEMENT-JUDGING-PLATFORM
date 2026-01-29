import { NextResponse } from 'next/server'
import { prisma } from '../../../../lib/db'
import { publish } from '../../../../lib/pubsub'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { judgeId, awardId, candidateId, score } = body
    if (!judgeId || !awardId || !candidateId || typeof score !== 'number') return NextResponse.json({ error: 'Invalid' }, { status: 400 })

    // up to application: check judge active, permissions, etc.
    const created = await prisma.judgeScore.create({ data: { judgeId, awardId, candidateId, score } })

    // publish a simple live aggregate event
    const agg = await prisma.judgeScore.groupBy({ by: ['candidateId'], where: { awardId }, _avg: { score: true }, _sum: { score: true } })
    await publish({ type: 'award_update', awardId, aggregates: agg })

    return NextResponse.json({ ok: true, created })
  } catch (err: any) {
    if (err?.code === 'P2002') return NextResponse.json({ error: 'Duplicate' }, { status: 409 })
    console.error(err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
