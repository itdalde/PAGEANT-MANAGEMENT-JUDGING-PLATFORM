import CandidateCard from '../../../components/CandidateCard'

export default async function CandidatesPage() {
  const res = await fetch(`${process.env.NEXTAUTH_URL ?? ''}/api/admin/candidates`, { cache: 'no-store' })
  const list = await res.json()
  return (
    <main className="container">
      <h2>Candidates</h2>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
        {list.map((c:any)=> <CandidateCard key={c.id} candidate={c} />)}
      </div>
    </main>
  )
}
