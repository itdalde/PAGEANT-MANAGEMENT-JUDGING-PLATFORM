import { NextResponse } from 'next/server'
import { rankAward } from '../../../../lib/leaderboard'

export async function GET(req: Request) {
  const url = new URL(req.url)
  const awardId = url.searchParams.get('awardId')
  if (!awardId) return NextResponse.json({ error: 'awardId required' }, { status: 400 })
  const ranking = await rankAward(awardId)
  return NextResponse.json({ ranking })
}
