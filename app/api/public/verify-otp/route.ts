import { NextResponse } from 'next/server'
import { prisma } from '../../../../lib/db'
import bcrypt from 'bcryptjs'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { email, code } = body
    if (!email || !code) return NextResponse.json({ error: 'Invalid' }, { status: 400 })

    const user = await prisma.publicUser.findUnique({ where: { email } })
    if (!user) return NextResponse.json({ error: 'No such user' }, { status: 404 })

    const otp = await prisma.oTP.findFirst({ where: { publicUserId: user.id, consumed: false, expiresAt: { gt: new Date() } }, orderBy: { createdAt: 'desc' } })
    if (!otp) return NextResponse.json({ error: 'No active OTP' }, { status: 400 })

    const ok = await bcrypt.compare(code, otp.tokenHash)
    if (!ok) {
      await prisma.oTP.update({ where: { id: otp.id }, data: { attempts: { increment: 1 } } })
      return NextResponse.json({ error: 'Invalid code' }, { status: 400 })
    }

    await prisma.oTP.update({ where: { id: otp.id }, data: { consumed: true } })
    await prisma.publicUser.update({ where: { id: user.id }, data: { verified: true } })

    return NextResponse.json({ ok: true, publicUserId: user.id, email: user.email })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
