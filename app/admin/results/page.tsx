export default async function ResultsPage() {
  return (
    <main className="container">
      <h2>Live Results</h2>
      <div className="card">Admin live view, rankings, and exports.</div>
      <div style={{marginTop:12}}>
        <a className="button" href="/api/admin/export/score-sheet?awardId=">Export Score Sheet (PDF)</a>
      </div>
      <div style={{marginTop:12}} id="liveAdmin">Waiting for updates...</div>
      <script dangerouslySetInnerHTML={{__html:`(function(){const es=new EventSource('/api/live/sse'); es.onmessage=e=>{ try{document.getElementById('liveAdmin').innerText = JSON.stringify(JSON.parse(e.data),null,2)}catch(_){} }})();`}} />
    </main>
  )
}
