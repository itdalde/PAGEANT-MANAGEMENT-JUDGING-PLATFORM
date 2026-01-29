import { NextResponse } from 'next/server'
import { prisma } from '../../../../lib/db'

export async function GET() {
  // aggregate judge scores and public votes per award
  const awards = await prisma.award.findMany()
  const results = []
  for (const a of awards) {
    if (a.type === 'SINGLE_VOTE') {
      const counts = await prisma.publicVote.groupBy({ by: ['candidateId'], where: { awardId: a.id }, _count: { candidateId: true } })
      results.push({ award: a, counts })
    } else {
      const agg = await prisma.judgeScore.groupBy({ by: ['candidateId'], where: { awardId: a.id }, _avg: { score: true }, _sum: { score: true }, _count: { candidateId: true } })
      results.push({ award: a, agg })
    }
  }
  return NextResponse.json(results)
}
