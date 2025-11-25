import React from 'react'
import heroImage from './assets/Hero.png.png'


const HeroSection = () => {
    return (
        <div>
                {/* HERO SECTION */}
        <section className="hero">
                <div className="hero-content">
                        <h2><span className="green">Chennai's No.1</span> Appliance Service Company</h2>
                        <p>Book Home Appliance Service in Just One Click</p>

                        <button className="book-btn">Book Now</button>

                        <p className="missed-call">Give missed call to book</p>

                        <p className="phone"><span>📞</span> 9346353532</p>
                </div>

                <img src="./assets/Hero.png.png" className="hero-man" alt="Friendly u." />
        </section>
        </div>
    )
}

export default HeroSection
