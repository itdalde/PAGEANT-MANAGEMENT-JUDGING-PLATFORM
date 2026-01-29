import { NextResponse } from 'next/server'
import { prisma } from '../../../../lib/db'

export async function GET() {
  const list = await prisma.judge.findMany({ include: { user: true } })
  return NextResponse.json(list)
}

export async function POST(req: Request) {
  const body = await req.json()
  const { userId, name } = body
  if (!userId || !name) return NextResponse.json({ error: 'Invalid' }, { status: 400 })
  const created = await prisma.judge.create({ data: { userId, name } })
  return NextResponse.json(created)
}
