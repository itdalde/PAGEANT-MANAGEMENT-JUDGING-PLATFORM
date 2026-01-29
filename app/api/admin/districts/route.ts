import { NextResponse } from 'next/server'
import { prisma } from '../../../../lib/db'

export async function GET() {
  const list = await prisma.district.findMany({ orderBy: { name: 'asc' } })
  return NextResponse.json(list)
}

export async function POST(req: Request) {
  const body = await req.json()
  const { name } = body
  if (!name) return NextResponse.json({ error: 'name required' }, { status: 400 })
  const created = await prisma.district.create({ data: { name } })
  return NextResponse.json(created)
}
