'use client'
import { useState, useRef, useEffect } from 'react'
import Toast from './Toast'
import Spinner from './Spinner'
import { useFocusTrap } from '../hooks/useFocusTrap'

export default function OTPModal({ open, onClose, onVerified }:{ open:boolean; onClose:()=>void; onVerified:(publicUserId:string, email?:string)=>void }){
  const [email,setEmail] = useState('')
  const [step,setStep] = useState<'request'|'verify'>('request')
  const [code,setCode] = useState('')
  const [loading,setLoading] = useState(false)
  const [toast,setToast] = useState<string | null>(null)
  const modalRef = useRef<HTMLDivElement | null>(null)

  useFocusTrap(modalRef, open, () => { onClose() })

  useEffect(()=>{
    if (open) setTimeout(()=>{
      // focus the first input if available
      const el = modalRef.current?.querySelector('input') as HTMLInputElement | null
      el?.focus()
    }, 0)
  },[open, step])

  async function requestOtp(){
    if (!email) { setToast('Please enter an email'); return }
    setLoading(true)
    try{
      const res = await fetch('/api/public/request-otp',{ method:'POST', body: JSON.stringify({ email }), headers: {'Content-Type':'application/json'} })
      const j = await res.json()
      if (res.ok) { setStep('verify'); setToast('Code sent to your email') }
      else setToast(j.error || 'Failed to send code')
    }catch(e){ setToast('Network error') }
    setLoading(false)
  }

  async function verify(){
    if (!code) { setToast('Enter the 6-digit code') ; return }
    setLoading(true)
    try{
      const res = await fetch('/api/public/verify-otp',{ method:'POST', body: JSON.stringify({ email, code }), headers: {'Content-Type':'application/json'} })
      const j = await res.json()
      if (res.ok && j.publicUserId){
        setToast('Verified')
        onVerified(j.publicUserId, j.email)
        onClose()
      } else setToast(j.error || 'Invalid code')
    }catch(e){ setToast('Network error') }
    setLoading(false)
  }

  if (!open) return null

  return (
    <div className="modal" aria-hidden={!open}>
      <div className="modal-content" role="dialog" aria-modal="true" aria-labelledby="otp-title" ref={modalRef} tabIndex={-1}>
        <h3 id="otp-title">Verify to vote</h3>
        {step === 'request' ? (
          <div style={{display:'flex',flexDirection:'column',gap:8}}>
            <input className="input" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email address" aria-label="Email address" />
            <div style={{display:'flex',gap:8,justifyContent:'flex-end'}}>
              <button className="button" onClick={onClose}>Cancel</button>
              <button className="button" onClick={requestOtp} disabled={loading}>{loading ? <Spinner /> : 'Send code'}</button>
            </div>
          </div>
        ) : (
          <div style={{display:'flex',flexDirection:'column',gap:8}}>
            <input className="input" value={code} onChange={e=>setCode(e.target.value)} placeholder="6-digit code" aria-label="6-digit code" />
            <div style={{display:'flex',gap:8,justifyContent:'flex-end'}}>
              <button className="button" onClick={()=>setStep('request')}>Back</button>
              <button className="button" onClick={verify} disabled={loading}>{loading ? <Spinner /> : 'Verify'}</button>
            </div>
          </div>
        )}
      </div>
      <Toast message={toast} onClose={()=>setToast(null)} />
    </div>
  )
}
