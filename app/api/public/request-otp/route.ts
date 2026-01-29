import { NextResponse } from 'next/server'
import { prisma } from '../../../../lib/db'
import bcrypt from 'bcryptjs'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { email } = body
    if (!email) return NextResponse.json({ error: 'Email required' }, { status: 400 })

    // find or create public user
    let user = await prisma.publicUser.findUnique({ where: { email } })
    if (!user) user = await prisma.publicUser.create({ data: { email } })

    // create OTP
    const code = Math.floor(100000 + Math.random() * 900000).toString()
    const hashed = await bcrypt.hash(code, 10)
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000) // 10 minutes

    await prisma.oTP.create({ data: { publicUserId: user.id, tokenHash: hashed, expiresAt } })

    // send via provider
    try {
      const { sendOtpEmail } = await import('../../../../lib/mailer')
      const result = await sendOtpEmail(email, code)
      if (!result.ok) {
        console.warn('OTP sending failed, falling back to log', result.error)
        console.log(`OTP for ${email}: ${code}`)
      }
    } catch (err) {
      console.warn('Mailer error, logged OTP to console', err)
      console.log(`OTP for ${email}: ${code}`)
    }

    return NextResponse.json({ ok: true, message: 'OTP sent (check your email)' })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
