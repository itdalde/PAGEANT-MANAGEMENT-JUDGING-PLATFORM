import { scoreSheetPdf } from '../../../../lib/pdf'
import { NextResponse } from 'next/server'
import { prisma } from '../../../../lib/db'

export async function GET(req: Request) {
  const url = new URL(req.url)
  const judgeId = url.searchParams.get('judgeId')
  const awardId = url.searchParams.get('awardId')
  const title = `Score sheet ${awardId ?? ''}`
  const candidates = await prisma.candidate.findMany({ orderBy: { number: 'asc' } })
  const stream = scoreSheetPdf({ title, candidates: candidates.map(c => ({ number: c.number, fullName: c.fullName })) })
  return new Response(stream, { headers: { 'Content-Type': 'application/pdf', 'Content-Disposition': `inline; filename="${title}.pdf"` } })
}
