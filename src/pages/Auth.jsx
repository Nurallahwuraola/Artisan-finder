import { useState } from 'react'
import AdminLogin from './AdminLogin.jsx'

export default function Auth({ users, register, login, openAdmin }) {
  const [mode, setMode] = useState('login')
  const [role, setRole] = useState('customer')
  const [error, setError] = useState('')

  const submit = e => {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.target))
    const phone = f.phone.trim()
    const found = users.find(u => u.phone === phone)
    if (mode === 'login') return found ? login(found.id) : setError('No account with that number. Sign up first.')
    if (found) return setError('That number is already registered.')
    const base = { role, name: f.name.trim(), phone }
    register(role === 'customer' ? { ...base, status: 'pending' } : { ...base, service: f.service.trim(), area: f.area.trim(),
      price: Number(f.price), bio: f.bio.trim(), status: 'pending', reviews: [] })
  }
  const switchMode = m => { setMode(m); setError('') }

  return (
    <section>
      <div className="tabs">
        <button className={mode === 'login' ? 'tab tab-active' : 'tab'} onClick={() => switchMode('login')}>Log in</button>
        <button className={mode === 'signup' ? 'tab tab-active' : 'tab'} onClick={() => switchMode('signup')}>Sign up</button>
      </div>
      <form className="card" onSubmit={submit}>
        {mode === 'signup' && <>
          <label className="field">I am a
            <select value={role} onChange={e => setRole(e.target.value)}>
              <option value="customer">Customer</option>
              <option value="artisan">Artisan</option>
            </select>
          </label>
          <input className="input" name="name" placeholder="Full name" required />
        </>}
        <input className="input" name="phone" type="tel" placeholder="Phone number" required />
        {mode === 'signup' && role === 'artisan' && <>
          <input className="input" name="service" placeholder="Service, e.g. Tailor" required />
          <input className="input" name="area" placeholder="Area in Nigerias" required />
          <input className="input" name="price" type="number" min="0" placeholder="Starting price (₦)" required />
          <textarea className="input" name="bio" placeholder="About your work" required />
        </>}
        {error && <p className="error">{error}</p>}
        <button className="btn btn-primary">{mode === 'login' ? 'Log in' : 'Create account'}</button>
      </form>
      <p className="app-note">Try: customer 0004, artisan 0001</p>
      <p className="app-note">Admin: 0000</p>
      <p className="app-note">Note: Admin login is for administrators only.</p>
      <AdminLogin openAdmin={openAdmin} /> 
    </section>
  )
}