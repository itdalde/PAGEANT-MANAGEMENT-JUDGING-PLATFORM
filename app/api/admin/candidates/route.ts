import { NextResponse } from 'next/server'
import { prisma } from '../../../../lib/db'

export async function GET() {
  const list = await prisma.candidate.findMany({ include: { district: true } })
  return NextResponse.json(list)
}

export async function POST(req: Request) {
  const body = await req.json()
  const { number, fullName, districtId, bio } = body
  if (!number || !fullName) return NextResponse.json({ error: 'Invalid' }, { status: 400 })
  const created = await prisma.candidate.create({ data: { number, fullName, districtId, bio } })
  return NextResponse.json(created)
}
