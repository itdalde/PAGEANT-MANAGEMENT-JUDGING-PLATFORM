import JudgeScoreForm from '../../../components/JudgeScoreForm'
import CandidateCard from '../../../components/CandidateCard'

export default async function JudgeCast({ params }: { params: { id: string } }) {
  // stub: fetch awards and candidates
  const awardsRes = await fetch(`${process.env.NEXTAUTH_URL ?? ''}/api/admin/awards`, { cache:'no-store' })
  const awards = await awardsRes.json()
  const cRes = await fetch(`${process.env.NEXTAUTH_URL ?? ''}/api/admin/candidates`, { cache:'no-store' })
  const candidates = await cRes.json()

  return (
    <main className="container">
      <h2>Judge {params.id}</h2>
      <div style={{display:'grid',gridTemplateColumns:'1fr 320px',gap:12}}>
        <div>
          {candidates.map((c:any)=>(
            <div key={c.id} style={{marginBottom:8}}>
              <CandidateCard candidate={c} />
              <div style={{display:'flex',gap:8,marginTop:8}}>
                {awards.map((a:any)=> (
                  <div key={a.id}><h4 style={{margin:0}}>{a.name}</h4>
                    <JudgeScoreForm awardId={a.id} candidateId={c.id} onSubmitted={()=>alert('Submitted')} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <aside className="card">Judge controls & status</aside>
      </div>
    </main>
  )
}
