'use client'
export default function Spinner({ size = 20 }: { size?: number }) {
  return (
    <div style={{width:size,height:size,borderRadius:'50%',border:`3px solid rgba(255,255,255,0.1)`,borderTopColor:'var(--accent)',animation:'spin 1s linear infinite'}} />
  )
}

// Add keyframes style in globals.css
