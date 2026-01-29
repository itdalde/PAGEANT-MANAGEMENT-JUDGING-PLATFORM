export default function HomePage() {
  return (
    <main className="container">
      <h1>Pageant Management Platform</h1>
      <p className="card">Welcome — choose Admin, Judge, or Vote to begin.</p>
      <div style={{display:'flex',gap:12,marginTop:12}}>
        <a className="button" href="/admin">Admin</a>
        <a className="button" href="/judge">Judge</a>
        <a className="button" href="/vote">Vote</a>
        <a className="button" href="/live/projector">Live</a>
      </div>
    </main>
  )
}
