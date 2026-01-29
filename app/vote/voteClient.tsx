'use client'
import { useState, useEffect } from 'react'
import OTPModal from '../../components/OTPModal'
import { usePublicUser } from '../../hooks/usePublicUser'
import { generateFingerprint } from '../../lib/fingerprint'
import Toast from '../../components/Toast'

export default function VoteClient({ awardId }: { awardId: string }) {
  const [candidates, setCandidates] = useState<any[]>([]) 
  const { publicUser, save } = usePublicUser()
  const [otpOpen,setOtpOpen] = useState(false)
  const [toast,setToast] = useState<string | null>(null)
  const [loadingVote, setLoadingVote] = useState<string | null>(null)
  const [votedCandidates, setVotedCandidates] = useState<Record<string, boolean>>({})

  useEffect(()=>{
    fetch('/api/admin/candidates').then(r=>r.json()).then(setCandidates)
  },[])

  async function vote(candidateId: string) {
    if (!publicUser) { setOtpOpen(true); return }
    setLoadingVote(candidateId)
    const deviceFingerprint = await generateFingerprint()
    const res = await fetch('/api/public/vote', { method: 'POST', body: JSON.stringify({ publicUserId: publicUser.id, candidateId, awardId, deviceFingerprint }), headers: {'Content-Type':'application/json'} })
    const j = await res.json()
    setLoadingVote(null)
    if (res.ok) {
      setToast('Thanks for voting!')
      setVotedCandidates(prev=>({ ...prev, [candidateId]: true }))
    } else {
      setToast(j.error || 'Error')
    }
  }

  return (
    <div>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:12}}>
        <div>
          <strong>People's Choice</strong>
          <div style={{color:'var(--muted)'}}>{publicUser ? `Signed in as ${publicUser.email ?? publicUser.id}` : 'Sign in to vote'}</div>
        </div>
        <div>
          {!publicUser ? <button className="button" onClick={()=>setOtpOpen(true)}>Verify to vote</button> : <button className="button" onClick={()=>{ localStorage.removeItem('pageant:publicUser'); window.location.reload() }}>Sign out</button>}
        </div>
      </div>

      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
        {candidates.map(c=>(
          <div className="card" key={c.id}>
            <h4 style={{marginTop:0}}>{c.fullName}</h4>
            <button className="button" onClick={()=>vote(c.id)} disabled={!!votedCandidates[c.id] || loadingVote === c.id}>{loadingVote === c.id ? 'Voting...' : votedCandidates[c.id] ? 'Voted' : 'Vote'}</button>
          </div>
        ))}
      </div>
      <OTPModal open={otpOpen} onClose={()=>setOtpOpen(false)} onVerified={(id,email)=>{ save({ id, email }); setOtpOpen(false); setToast('Verified! You can now vote.') }} />
      <Toast message={toast} onClose={()=>setToast(null)} />
    </div>
  )
}
