import { useState } from 'react'

const ADMIN_PASSCODE = 'team-2027'

export default function AdminLogin({ openAdmin }) {
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')

  const submit = e => {
    e.preventDefault()
    if (new FormData(e.target).get('code') === ADMIN_PASSCODE) openAdmin()
    else setError('Wrong passcode.')
  }

  if (!show) return <button className="btn" onClick={() => setShow(true)}>Admin</button>

  return (
    <form className="card" onSubmit={submit}>
      <input className="input" name="code" type="password" placeholder="Admin passcode" required />
      {error && <p className="error">{error}</p>}
      <button className="btn btn-primary">Enter</button>
    </form>
  )
}