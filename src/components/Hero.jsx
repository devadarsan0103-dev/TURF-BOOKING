import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarCheck, Compass } from 'lucide-react';
import heroTurfImg from '../assets/images/hero-turf.jpg';

export default function Hero() {
  const scrollToFacilities = () => {
    const target = document.getElementById('facilities');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero-section">
      <div className="hero-bg">
        <img src={heroTurfImg} alt="RK Turf illuminated 24/7 artificial sports arena" />
      </div>
      <div className="hero-overlay" />

      <div className="container">
        <div className="hero-content page-enter">
          <div className="hero-pill">
            <span className="hero-live-dot" />
            OPEN 24/7 • CRICKET &amp; FOOTBALL
          </div>

          <h1 className="hero-title">
            YOUR GAME.
            <span>YOUR TURF.</span>
          </h1>

          <p className="hero-subtitle">
            Experience the best Cricket and Football turf facility at RK Turf. Pro-grade artificial
            grass, stadium LED floodlights, and effortless 24/7 slot reservations.
          </p>

          <div className="hero-cta-group">
            <Link to="/booking" className="btn btn-primary btn-lg">
              <CalendarCheck size={19} />
              BOOK YOUR SLOT
              <ArrowRight size={18} />
            </Link>
            <button
              type="button"
              onClick={scrollToFacilities}
              className="btn btn-secondary btn-lg"
            >
              <Compass size={19} />
              EXPLORE OUR TURF
            </button>
          </div>

          <div className="hero-stats">
            <div>
              <div className="hero-stat-val">24/7</div>
              <div className="hero-stat-label">Floodlit Access</div>
            </div>
            <div>
              <div className="hero-stat-val">2 ARENAS</div>
              <div className="hero-stat-label">Cricket &amp; Football</div>
            </div>
            <div>
              <div className="hero-stat-val">FIFA PRO</div>
              <div className="hero-stat-label">Shock-Pad Turf</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
