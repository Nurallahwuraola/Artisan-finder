import React from 'react'
import { Link } from 'react-router-dom'
import './Home.css'
import { MdLocationOn ,MdSearch} from 'react-icons/md'
import HeroImg from '../assets/hero.jpg'
import FausetImg from '../assets/fauset.png'
import HammerImg from '../assets/hammer.png'
import PaintImg from '../assets/paint.png'
import sciImg from '../assets/scissors.png'
import SewImg from '../assets/sewing.png'
import ThunderImg from '../assets/thunder.png'

const Home = () => {
    return (
        <div className='home'>
           
            <section className="hero-section">
                <div className="hero-text">
                    <div className="hero-badge">
                        <span>Find Skilled</span> . <span>Verified</span> . <span>Trusted</span>
                    </div>
                    <h1>Artisan <span>Finder</span>  </h1>
                    <h2>Find skilled, verified artisans near you</h2>
                    <p>Connect with skilled plumbers, electricians, carpenters and more in your area.Quality work , trusted professionals</p>
                
                {/* <div className="search-box">
                    <div className="search-input-box">
                    <MdSearch className='search-icon'/>
                    <input placeholder='Search for a service (e.g plumber)'/> */}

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

            
            <section className="categories">
                <h2>Browse by Categories</h2>
                <div className='category-grid'>

<div className="first-img"><img src={FausetImg} alt='Plumber'/><p>Plumber</p></div>
<div className="first-img"><img src={HammerImg} alt='Carpenter'/><p>Carpenter</p></div>
<div className="first-img"><img src={PaintImg} alt='painter'/><p>Painter</p></div>
<div className="first-img"><img src={sciImg} alt='Hair Stylist'/><p>Hair Stylist</p></div>
<div className="first-img"><img src={SewImg} alt='Tailor'/><p>Tailor</p></div>
<div className="first-img"><img src={ThunderImg} alt='Electricianr'/><p>Electrician</p></div>


                </div>
            </section>
        </div>
    )
}
export default Home;