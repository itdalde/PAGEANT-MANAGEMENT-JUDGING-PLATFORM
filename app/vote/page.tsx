import dynamic from 'next/dynamic'
const VoteClient = dynamic(() => import('./voteClient'), { ssr: false })

export default function VotePage() {
  // default award id for peoples choice in seed
  const awardId = ''
  return (
    <main className="container">
      <h2>People's Choice</h2>
      <div className="card">Vote for your favourite candidate below.</div>
      <VoteClient awardId={awardId} />
    </main>
  )
}
