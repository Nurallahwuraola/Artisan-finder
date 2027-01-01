import React from 'react'
import { Link } from 'react-router-dom'
import './Home.css'
import { MdLocationOn ,MdSearch} from 'react-icons/md'
import HeroImg from '../assets/hero.jpg'
import AdminLogin from './Admin-Login.jsx'


export default function Home({ openAdmin }) {
    return (
        <div className='home'>
            <nav className='navbar'>
                <h2 className='logo'>Artisan <span>Finder</span></h2>
                <ul className='nav-links'>
                    <li><Link to='/'>Home</Link></li>
                    <li><Link to='/find-artisan'>Find an Artisan</Link></li>
                    <li><Link to='/about'>About</Link></li>
                    <li><Link to='/contact'>Contact</Link></li>
                </ul>
                <div className='nav-buttons'>
                    <Link to='/login' className='login-button'>Login</Link>
                    <Link to='/signup' className='signup-button'>Sign Up</Link>
                </div>
            </nav>

            <section className='hero-section'>
                <div className='hero-text'>
                    <div className='hero-badge'>
                        <span>Find Skilled</span> . <span>Verified</span> . <span>Trusted</span>
                    </div>
                    <h1>Artisan <span>Finder</span></h1>
                    <h2>Find skilled, verified artisans near you</h2>
                    <p>Connect with skilled plumbers, electricians, carpenters and more in your area. Quality work, trusted professionals.</p>

                    <div className='search-box'>
                        <div className='search-input-box'>
                            <MdSearch className='search-icon' />
                            <input placeholder='Search for a service (e.g. plumber)' />
                            <div className='location-box'>
                                <MdLocationOn className='location-icon' /> All locations
                            </div>
                        </div>
                        <button>Search</button>
                    </div>
                </div>
                <div className='hero-image'>
                    <img src={HeroImg} alt='Artisan' className='hero-img' />
                </div>
            </section>

            <section className='admin-login-section'>
                <AdminLogin openAdmin={openAdmin} />
            </section>
        </div>
    )
}