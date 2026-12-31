export default function Admin({ users, setUser }) {
  const pending = users.filter(u => u.status === 'pending')
  return (
    <section>
      <h2>Waiting for verification</h2>
      {pending.length === 0 && <p>Nothing to review.</p>}
      {pending.map(u => (
        <div key={u.id} className="card">
          <p><strong>{u.name}</strong> · {u.role} · {u.phone}</p>
          {u.role === 'artisan' && <p>{u.service} · {u.area}</p>}
          <button className="btn btn-primary" onClick={() => setUser(u.id, { status: 'verified' })}>Approve</button>
          <button className="btn" onClick={() => setUser(u.id, { status: 'rejected' })}>Reject</button>
        </div>
      ))}
    </section>
  )
}