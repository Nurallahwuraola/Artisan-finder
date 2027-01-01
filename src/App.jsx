import { useState } from 'react'
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Auth from './pages/Auth.jsx'
import Admin from './pages/Admin.jsx'
import useSaved from './useSaved.js'
import { seedUsers } from './data.js'

export default function App() {
  const [users, setUsers] = useSaved('af-users', seedUsers)
  const [messages, setMessages] = useSaved('af-messages', [])
  const [bookings, setBookings] = useSaved('af-bookings', [])
  const [userId, setUserId] = useState(null)
  const [admin, setAdmin] = useState(false)
  const navigate = useNavigate()
  const user = users.find(u => u.id === userId)
  const update = set => (id, changes) => set(list => list.map(x => x.id === id ? { ...x, ...changes } : x))

  const props = {
    user, users, messages, bookings,
    setUser: update(setUsers),
    setBooking: update(setBookings),
    addBooking: b => setBookings(list => [...list, { ...b, id: Date.now(), status: 'requested' }]),
    sendMessage: (customerId, artisanId, text) => setMessages(list => [...list,
      { id: Date.now(), customerId, artisanId, from: userId, text, read: false }]),
    markRead: otherId => setMessages(list => list.map(m =>
      m.from === otherId && (m.customerId === userId || m.artisanId === userId) ? { ...m, read: true } : m)),
  }
  const register = data => {
    const id = Date.now()
    setUsers(list => [...list, { ...data, id }])
    setUserId(id)
  }
  const openAdmin = () => { setAdmin(true); navigate('/admin') }
  const logout = () => { setUserId(null); setAdmin(false); navigate('/') }

  const withHeader = (subtitle, page) => (
    <div className="app">
      <header className="app-header">
        <div>
          <h1 className="app-title">Artisan Finder</h1>
          <p className="app-note">{subtitle}</p>
        </div>
        <button className="btn" onClick={logout}>{user || admin ? 'Log out' : 'Home'}</button>
      </header>
      <main>{page}</main>
    </div>
  )

  const account = mode => {
    if (!user) return withHeader('Welcome',
      <Auth key={mode} initialMode={mode} users={users} register={register} login={setUserId} />)
    const Page = user.role === 'artisan' ? Dashboard : Customer
    return withHeader(`${user.name} · ${user.role}`, <Page {...props} />)
  }

  return (
    <Routes>
      <Route path="/" element={<Home openAdmin={openAdmin} />} />
      <Route path="/login" element={account('login')} />
      <Route path="/signup" element={account('signup')} />
      <Route path="/find-artisan" element={account('login')} />
      <Route path="/admin" element={admin ? withHeader('Admin', <Admin {...props} />) : <Navigate to="/" />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  )
}