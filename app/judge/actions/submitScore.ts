import { prisma } from '../../../lib/db'
import emitter from '../../../lib/events'

export async function submitScoreAction({ judgeId, awardId, candidateId, score }: { judgeId: string; awardId: string; candidateId: string; score: number }) {
  // server action to be imported into server components
  const created = await prisma.judgeScore.create({ data: { judgeId, awardId, candidateId, score } })
  const agg = await prisma.judgeScore.groupBy({ by: ['candidateId'], where: { awardId }, _avg: { score: true } })
  emitter.emit('live:update', { type: 'award_update', awardId, aggregates: agg })
  return created
}
