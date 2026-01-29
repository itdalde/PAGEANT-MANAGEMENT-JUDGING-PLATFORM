'use client'
import { useState } from 'react'

export default function JudgeScoreForm({ awardId, candidateId, onSubmitted }: { awardId: string; candidateId: string; onSubmitted?: () => void }) {
  const [score, setScore] = useState(8)
  const [loading,setLoading] = useState(false)

  async function submit() {
    setLoading(true)
    try {
      const res = await fetch('/api/judge/submit-score', { method: 'POST', body: JSON.stringify({ awardId, candidateId, score }), headers: { 'Content-Type': 'application/json' } })
      if (res.ok) onSubmitted?.()
      else alert('Error: ' + res.statusText)
    } catch (e) { console.error(e); alert('Network error') }
    setLoading(false)
  }

  return (
    <div className="card">
      <label>Score: <strong>{score}</strong></label>
      <input type="range" min={1} max={10} value={score} onChange={(e)=>setScore(Number(e.target.value))} />
      <div style={{marginTop:8}}>
        <button className="button" onClick={submit} disabled={loading}>{loading ? 'Sending...' : 'Submit'}</button>
      </div>
    </div>
  )
}
