'use client'
import { useState } from 'react'
import { signIn } from 'next-auth/react'

export default function SignInPage() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    await signIn('credentials', { redirect: true, email })
    setLoading(false)
  }
  return (
    <main style={{padding:24}}>
      <h2>Sign in</h2>
      <form onSubmit={submit} style={{display:'flex',flexDirection:'column',gap:8,maxWidth:320}}>
        <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <button className="button" type="submit" disabled={loading}>{loading ? 'Signing in...' : 'Sign in'}</button>
      </form>
    </main>
  )
}
