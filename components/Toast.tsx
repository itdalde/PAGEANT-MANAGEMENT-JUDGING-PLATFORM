'use client'
import { useEffect } from 'react'

export default function Toast({ message, onClose, duration = 4000 }: { message: string | null; onClose: () => void; duration?: number }) {
  useEffect(() => {
    if (!message) return
    const id = setTimeout(onClose, duration)
    return () => clearTimeout(id)
  }, [message, duration, onClose])

  if (!message) return null
  return (
    <div style={{position:'fixed',right:20,top:20,zIndex:9999,background:'#111',color:'#fff',padding:'12px 16px',borderRadius:8,boxShadow:'0 6px 18px rgba(0,0,0,0.5)'}}>
      {message}
    </div>
  )
}
