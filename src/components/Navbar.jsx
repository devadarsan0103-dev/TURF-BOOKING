import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, ShieldCheck, X, CalendarCheck } from 'lucide-react';
import '../styles/navbar.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  const handleSectionLink = (sectionId) => {
    setMenuOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-inner">
        <Link to="/" className="brand-logo" aria-label="RK Turf Home">
          <span className="brand-mark">RK</span>
          <span className="brand-text">
            <span className="brand-name">RK TURF</span>
            <span className="brand-sub">24/7 Sports Arena</span>
          </span>
        </Link>

        <nav aria-label="Primary Navigation">
          <ul className="nav-links">
            <li>
              <Link
                to="/"
                className={`nav-link ${location.pathname === '/' && !location.hash ? 'active' : ''}`}
              >
                Home
              </Link>
            </li>
            <li>
              <a
                href="#about"
                className="nav-link"
                onClick={(e) => {
                  e.preventDefault();
                  handleSectionLink('about');
                }}
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#facilities"
                className="nav-link"
                onClick={(e) => {
                  e.preventDefault();
                  handleSectionLink('facilities');
                }}
              >
                Facilities
              </a>
            </li>
            <li>
              <Link
                to="/booking"
                className={`nav-link ${location.pathname === '/booking' ? 'active' : ''}`}
              >
                Book a Slot
              </Link>
            </li>
            <li>
              <a
                href="#contact"
                className="nav-link"
                onClick={(e) => {
                  e.preventDefault();
                  handleSectionLink('contact');
                }}
              >
                Contact
              </a>
            </li>
          </ul>
        </nav>

        <div className="nav-actions">
          <Link to="/admin/login" className="nav-admin-link">
            <ShieldCheck size={16} />
            Login / Admin
          </Link>
          <Link to="/booking" className="btn btn-primary btn-sm">
            <CalendarCheck size={16} />
            Book Now
          </Link>
        </div>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {menuOpen && (
        <div className="mobile-drawer">
          <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>
            Home
          </Link>
          <a
            href="#about"
            className="nav-link"
            onClick={(e) => {
              e.preventDefault();
              handleSectionLink('about');
            }}
          >
            About
          </a>
          <a
            href="#facilities"
            className="nav-link"
            onClick={(e) => {
              e.preventDefault();
              handleSectionLink('facilities');
            }}
          >
            Facilities
          </a>
          <Link
            to="/booking"
            className={`nav-link ${location.pathname === '/booking' ? 'active' : ''}`}
          >
            Book a Slot
          </Link>
          <a
            href="#contact"
            className="nav-link"
            onClick={(e) => {
              e.preventDefault();
              handleSectionLink('contact');
            }}
          >
            Contact
          </a>
          <div className="mobile-drawer-actions">
            <Link to="/admin/login" className="btn btn-secondary btn-sm">
              <ShieldCheck size={16} />
              Admin
            </Link>
            <Link to="/booking" className="btn btn-primary btn-sm">
              Book Slot
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
