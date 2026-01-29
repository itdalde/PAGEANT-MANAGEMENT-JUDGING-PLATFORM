export const revalidate = 0

export default function Projector() {
  return (
    <main style={{width:'100vw',height:'100vh',display:'flex',alignItems:'center',justifyContent:'center',flexDirection:'column',background:'#000'}}>
      <h1 style={{fontSize:48,color:'#fff'}}>Live Results</h1>
      <div id="live" style={{width:'80%',height:'60%',background:'#021226',borderRadius:12,display:'flex',alignItems:'center',justifyContent:'center'}}>
        <div style={{color:'#fff'}}>Waiting for live updates...</div>
      </div>
      <script dangerouslySetInnerHTML={{__html: `
        const es = new EventSource('/api/live/sse')
        es.onmessage = e => {
          try { const d = JSON.parse(e.data); document.getElementById('live').innerText = JSON.stringify(d,null,2) }
          catch(e){ console.log(e) }
        }
      `}} />
    </main>
  )
}
