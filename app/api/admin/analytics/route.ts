import { NextResponse } from 'next/server'
import { prisma } from '../../../../lib/db'

export async function GET(req: Request) {
  // Accept awardId param
  const url = new URL(req.url)
  const awardId = url.searchParams.get('awardId')
  // global distribution
  const scores = await prisma.judgeScore.findMany({ where: awardId ? { awardId } : undefined })
  // compute per-judge averages and z-scores
  const byJudge: Record<string, { avg: number; count: number }>= {}
  const all: number[] = []
  scores.forEach(s => { all.push(s.score); if(!byJudge[s.judgeId]) byJudge[s.judgeId]={avg:0,count:0}; byJudge[s.judgeId].avg+=s.score; byJudge[s.judgeId].count+=1 })
  const globalAvg = all.reduce((a,b)=>a+b,0)/Math.max(1,all.length)
  const variance = all.reduce((a,b)=>a+(b-globalAvg)*(b-globalAvg),0)/Math.max(1,all.length)
  const std = Math.sqrt(variance)
  const results = Object.entries(byJudge).map(([judgeId, v]) => ({ judgeId, avg: v.avg / v.count, count: v.count, z: std ? (v.avg / v.count - globalAvg) / std : 0 }))
  return NextResponse.json({ globalAvg, std, results })
}
