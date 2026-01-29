import { prisma } from './db'

export async function rankAward(awardId: string) {
  const award = await prisma.award.findUnique({ where: { id: awardId } })
  if (!award) throw new Error('No award')
  if (award.type === 'SINGLE_VOTE') {
    const counts = await prisma.publicVote.groupBy({ by: ['candidateId'], where: { awardId }, _count: { candidateId: true } })
    // sort and tie-break by earliest vote timestamp
    const res = await Promise.all(counts.map(async c => {
      const earliest = await prisma.publicVote.findFirst({ where: { awardId, candidateId: c.candidateId }, orderBy: { createdAt: 'asc' } })
      return { candidateId: c.candidateId, votes: c._count.candidateId, earliest: earliest?.createdAt }
    }))
    res.sort((a,b)=> b.votes - a.votes || (a.earliest && b.earliest ? a.earliest.getTime() - b.earliest.getTime() : 0))
    return res
  }
  // SCORE_BASED
  const agg = await prisma.judgeScore.groupBy({ by: ['candidateId'], where: { awardId }, _avg: { score: true }, _sum: { score: true }, _count: { candidateId: true } })
  // fetch highest-score counts
  const winners = await Promise.all(agg.map(async g => {
    const maxScore = await prisma.judgeScore.findFirst({ where: { awardId, candidateId: g.candidateId }, orderBy: { score: 'desc' } })
    const countHighest = await prisma.judgeScore.count({ where: { awardId, candidateId: g.candidateId, score: maxScore?.score } })
    return { candidateId: g.candidateId, avg: g._avg.score ?? 0, sum: g._sum.score ?? 0, countHighest }
  }))
  winners.sort((a,b)=> b.avg - a.avg || b.countHighest - a.countHighest || b.sum - a.sum )
  return winners
}
