import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className='navbar'>
      <h2 className='logo'>Artisan <span>Finder</span></h2>

      <div className={`nav-menu ${menuOpen ? 'open' : ''}`}>
        <ul className='nav-links'>
          <li><Link to='/' onClick={() => setMenuOpen(false)}>Home</Link></li>
          <li><Link to='/find-artisan' onClick={() => setMenuOpen(false)}>Find an Artisan</Link></li>
          <li><Link to='/about' onClick={() => setMenuOpen(false)}>About</Link></li>
          <li><Link to='/contact' onClick={() => setMenuOpen(false)}>Contact</Link></li>
        </ul>
      </div>

      <div className='nav-buttons'>
        <Link to='/login' className='login-button'>Login</Link>
        <Link to='/signup' className='signup-button'>Sign Up</Link>
      </div>

      <button
        className={`hamburger ${menuOpen ? 'open' : ''}`}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span className='bar'></span>
        <span className='bar'></span>
        <span className='bar'></span>
      </button>
    </nav>
  )
}

export default Navbar