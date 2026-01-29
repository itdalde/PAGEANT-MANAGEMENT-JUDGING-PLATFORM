export default function AdminPage() {
  return (
    <main className="container">
      <h2>Admin Panel</h2>
      <div className="card">Manage Districts, Candidates, Awards, Judges, and Results.</div>
      <ul>
        <li><a href="/admin/districts">Districts</a></li>
        <li><a href="/admin/candidates">Candidates</a></li>
        <li><a href="/admin/awards">Awards</a></li>
        <li><a href="/admin/judges">Judges</a></li>
        <li><a href="/admin/results">Results</a></li>
        <li><a href="/admin/intro-slideshow">Intro Slideshow</a></li>
      </ul>
    </main>
  )
}
