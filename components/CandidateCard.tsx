export default function CandidateCard({ candidate }: { candidate: any }) {
  return (
    <div className="card" style={{display:'flex',gap:12,alignItems:'center'}}>
      <div style={{width:120,height:120,background:'#071226',borderRadius:8,display:'flex',alignItems:'center',justifyContent:'center'}}>
        {candidate.photoUrl ? <img src={candidate.photoUrl} alt={candidate.fullName} style={{width:'100%',height:'100%',objectFit:'cover',borderRadius:8}}/> : <div style={{color:'#fff'}}># {candidate.number}</div>}
      </div>
      <div>
        <h3 style={{margin:0}}>{candidate.fullName}</h3>
        <p style={{margin:0,color:'var(--muted)'}}>{candidate.bio}</p>
      </div>
    </div>
  )
}
