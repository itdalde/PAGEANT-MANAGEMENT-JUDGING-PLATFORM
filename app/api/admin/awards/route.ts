import { NextResponse } from 'next/server'
import { prisma } from '../../../../lib/db'

export async function GET() {
  const list = await prisma.award.findMany({ orderBy: { order: 'asc' } })
  return NextResponse.json(list)
}

export async function POST(req: Request) {
  const body = await req.json()
  const { name, type, publicVoting } = body
  if (!name || !type) return NextResponse.json({ error: 'Invalid' }, { status: 400 })
  const created = await prisma.award.create({ data: { name, type, publicVoting } })
  return NextResponse.json(created)
}
