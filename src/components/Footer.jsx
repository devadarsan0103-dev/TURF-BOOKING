import React from 'react';
import { Link } from 'react-router-dom';
import {
  Clock,
  Instagram,
  Facebook,
  Youtube,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { TURF_INFO } from '../data/mockData';
import '../styles/navbar.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand-logo">
              <span className="brand-mark">RK</span>
              <span className="brand-text">
                <span className="brand-name">RK TURF</span>
                <span className="brand-sub">24/7 Cricket &amp; Football</span>
              </span>
            </Link>
            <p className="footer-desc">
              Professional floodlit artificial turf arena built for high-intensity Cricket and
              Football matches around the clock.
            </p>
            <div className="footer-socials">
              <a href="#contact" className="social-pill" aria-label="Instagram">
                <Instagram size={18} />
              </a>
              <a href="#contact" className="social-pill" aria-label="Facebook">
                <Facebook size={18} />
              </a>
              <a href="#contact" className="social-pill" aria-label="YouTube">
                <Youtube size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-list">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/booking">Book a Slot</Link>
              </li>
              <li>
                <Link to="/payment">Payment Summary</Link>
              </li>
              <li>
                <Link to="/admin/login">
                  <ShieldCheck size={15} />
                  Owner Admin Login
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer-title">Sports Facilities</h4>
            <ul className="footer-list">
              <li>
                <Link to="/booking?sport=Cricket">Box Cricket Turf</Link>
              </li>
              <li>
                <Link to="/booking?sport=Football">7-a-Side Football Turf</Link>
              </li>
              <li>
                <Link to="/booking">24/7 Night Floodlights</Link>
              </li>
              <li>
                <Link to="/booking">Corporate &amp; League Matches</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer-title">Contact Info</h4>
            <ul className="footer-list">
              <li>
                <MapPin size={16} className="text-accent" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>{TURF_INFO.address}</span>
              </li>
              <li>
                <Phone size={16} className="text-accent" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>{TURF_INFO.phone}</span>
              </li>
              <li>
                <Mail size={16} className="text-accent" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>{TURF_INFO.email}</span>
              </li>
              <li>
                <Clock size={16} className="text-accent" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>Open 24 Hours / 7 Days</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} RK TURF Sports Arena. All rights reserved.</p>
          <p>Frontend Preview Mode • Demo availability &amp; sample booking records</p>
        </div>
      </div>
    </footer>
  );
}
