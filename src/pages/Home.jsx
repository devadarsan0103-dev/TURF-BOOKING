import React, { useEffect, useState } from 'react';
import {
  CalendarCheck,
  Clock,
  CreditCard,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sliders,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import Hero from '../components/Hero';
import FacilityCard from '../components/FacilityCard';
import { useTurf } from '../context/TurfContext';
import { TURF_INFO } from '../data/mockData';
import cricketImg from '../assets/images/cricket-turf.jpg';
import footballImg from '../assets/images/football-turf.jpg';
import heroImg from '../assets/images/hero-turf.jpg';
import gallery1Img from '../assets/images/gallery-1.jpg';
import gallery2Img from '../assets/images/gallery-2.jpg';
import gallery3Img from '../assets/images/gallery-3.jpg';
import '../styles/home.css';

const WHY_CHOOSE_ITEMS = [
  {
    icon: Clock,
    title: 'Available 24/7',
    desc: 'Play early dawn, mid-day, or midnight under high-efficiency LED stadium floodlights.',
  },
  {
    icon: CalendarCheck,
    title: 'Easy Online Booking',
    desc: 'Check slot status and submit your Cricket or Football reservation request in seconds.',
  },
  {
    icon: Trophy,
    title: 'Cricket and Football',
    desc: 'Dedicated multi-sport pitches engineered for crisp bounce, grip, and high-tempo matches.',
  },
  {
    icon: Sliders,
    title: 'Flexible Booking Durations',
    desc: 'Choose 30 minutes, 1 hour, 90 minutes, 2–4 hours, or enter your own custom duration.',
  },
  {
    icon: CreditCard,
    title: 'Easy Advance Payment',
    desc: 'Reserve with a simple advance UPI preview and settle the remaining balance at the turf.',
  },
  {
    icon: ShieldCheck,
    title: 'Professional Sports Environment',
    desc: 'Shock-absorbent FIFA-grade artificial grass, high perimeter nets, and clean dugouts.',
  },
];

const GALLERY_PHOTOS = [
  {
    src: heroImg,
    caption: 'Main Floodlit Multi-Sport Arena',
    tag: '24/7 Stadium Lighting',
    featured: true,
  },
  {
    src: gallery1Img,
    caption: 'FIFA-Grade Synthetic Grass & Infill',
    tag: 'Football Pitch',
  },
  {
    src: gallery2Img,
    caption: 'Night Cricket Pitch & Illuminated Stumps',
    tag: 'Box Cricket',
  },
  {
    src: gallery3Img,
    caption: 'Elevated Arena & Spectator Dugout Lounge',
    tag: 'Facilities',
  },
  {
    src: footballImg,
    caption: '7-a-Side Football Field Lines',
    tag: 'Match Ready',
  },
  {
    src: cricketImg,
    caption: 'Enclosed High-Net Cricket Zone',
    tag: 'Pro Turf',
  },
];

export default function Home() {
  const { pricing } = useTurf();
  const [lightboxPhoto, setLightboxPhoto] = useState(null);

  useEffect(() => {
    const blocks = document.querySelectorAll('.reveal-block');
    if (!('IntersectionObserver' in window)) {
      blocks.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    blocks.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="page-enter">
      <Hero />

      {/* About Section */}
      <section id="about" className="about-section section-padding">
        <div className="container about-grid reveal-block">
          <div>
            <span className="section-eyebrow">
              <Sparkles size={14} />
              About RK Turf
            </span>
            <h2 className="section-heading">
              Built for Players Who Demand <span className="text-accent">Stadium Quality</span>
            </h2>
            <p className="section-subtitle" style={{ marginBottom: '1rem' }}>
              RK Turf is a modern 24-hour Cricket and Football sports complex designed for friendly
              squad matches, corporate tournaments, and high-energy late-night games.
            </p>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem' }}>
              With cushioned artificial grass, glare-free overhead floodlights, and seamless digital
              slot scheduling, every match feels like kickoff under the big lights.
            </p>

            <div className="about-highlights">
              <div className="about-mini-card">
                <Clock size={22} className="text-accent" />
                <h4>Open 24 Hours</h4>
                <p>Book morning nets, evening rivalries, or midnight sessions anytime.</p>
              </div>
              <div className="about-mini-card">
                <Trophy size={22} className="text-accent" />
                <h4>Dual Sports Arena</h4>
                <p>Dedicated Cricket and Football turfs maintained daily to pro standards.</p>
              </div>
            </div>
          </div>

          <div className="about-visual">
            <img src={gallery3Img} alt="RK Turf modern sports facility and spectator lounge" />
            <div className="about-floating-badge">
              <div>
                <div style={{ fontWeight: 700, fontSize: '1rem' }}>All-Weather Artificial Grass</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  Rapid drainage • Shock-pad cushioning • High-grip fibers
                </div>
              </div>
              <span className="status-badge status-available">24/7 Open</span>
            </div>
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section id="facilities" className="facilities-section section-padding">
        <div className="container reveal-block">
          <div className="section-header-center">
            <span className="section-eyebrow">Our Facilities</span>
            <h2 className="section-heading">
              Choose Your <span className="text-accent">Battleground</span>
            </h2>
            <p className="section-subtitle">
              Two purpose-built artificial turf arenas engineered for Cricket and Football action.
            </p>
          </div>

          <div className="facilities-grid">
            <FacilityCard
              sport="Cricket"
              title="Cricket Turf"
              tag="Box & Pitch Arena"
              description="Enjoy exciting cricket matches with your friends."
              image={cricketImg}
              hourlyRate={pricing.cricketHourly}
              specs={[
                'True-bounce batting surface',
                'Full 360° high-tension netting',
                'Stumps & boundary markings',
                'Anti-glare LED floodlights',
              ]}
              buttonLabel="Book Cricket Slot"
            />

            <FacilityCard
              sport="Football"
              title="Football Turf"
              tag="5s & 7s Pitch"
              description="Enjoy football matches on our premium artificial turf."
              image={footballImg}
              hourlyRate={pricing.footballHourly}
              specs={[
                'FIFA-grade 50mm turf blades',
                'Rubber infill shock absorption',
                'Crisp white pitch & box lines',
                'Pro goalposts & dugout bench',
              ]}
              buttonLabel="Book Football Slot"
            />
          </div>
        </div>
      </section>

      {/* Why Choose RK Turf */}
      <section className="section-padding">
        <div className="container reveal-block">
          <div className="section-header-center">
            <span className="section-eyebrow">Why Choose RK Turf</span>
            <h2 className="section-heading">
              Engineered for <span className="text-accent">Effortless Play</span>
            </h2>
            <p className="section-subtitle">
              From flexible booking durations to 24/7 floodlit turf access, every detail puts
              players first.
            </p>
          </div>

          <div className="why-grid">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="why-card">
                  <div className="why-icon">
                    <Icon size={22} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="gallery-section section-padding">
        <div className="container reveal-block">
          <div className="section-header-center">
            <span className="section-eyebrow">Arena Gallery</span>
            <h2 className="section-heading">
              Inside <span className="text-accent">RK Turf</span>
            </h2>
            <p className="section-subtitle">
              A closer look at our floodlit Cricket and Football surfaces, night ambience, and player
              dugouts.
            </p>
          </div>

          <div className="gallery-grid">
            {GALLERY_PHOTOS.map((photo) => (
              <div
                key={photo.caption}
                className={`gallery-item ${photo.featured ? 'featured' : ''}`}
                role="button"
                tabIndex={0}
                onClick={() => setLightboxPhoto(photo)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setLightboxPhoto(photo);
                }}
              >
                <img src={photo.src} alt={photo.caption} loading="lazy" />
                <div className="gallery-caption">
                  <span>{photo.caption}</span>
                  <span className="status-badge status-available">{photo.tag}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-padding">
        <div className="container reveal-block">
          <div className="section-header-center">
            <span className="section-eyebrow">Visit &amp; Contact</span>
            <h2 className="section-heading">
              Find <span className="text-accent">RK Turf</span>
            </h2>
            <p className="section-subtitle">
              Have questions about bulk tournament bookings or custom timings? Reach out directly.
            </p>
          </div>

          <div className="contact-grid">
            <div className="contact-card">
              <div className="contact-info-list">
                <div>
                  <h3 className="display-title" style={{ fontSize: '1.8rem', marginBottom: '0.3rem' }}>
                    {TURF_INFO.brandName}
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                    Open 24/7 for Cricket &amp; Football reservations
                  </p>
                </div>

                <div className="contact-info-row">
                  <div className="contact-icon-box">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600 }}>Arena Address (Placeholder)</div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                      {TURF_INFO.address}
                    </div>
                  </div>
                </div>

                <div className="contact-info-row">
                  <div className="contact-icon-box">
                    <Phone size={20} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600 }}>Contact Number (Placeholder)</div>
                    <div className="mono" style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                      {TURF_INFO.phone}
                    </div>
                  </div>
                </div>

                <div className="contact-info-row">
                  <div className="contact-icon-box">
                    <Clock size={20} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600 }}>Operating Hours</div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                      24 Hours • Monday – Sunday
                    </div>
                  </div>
                </div>
              </div>

              <a
                href={`https://wa.me/${TURF_INFO.whatsappNumber}?text=Hi%20RK%20Turf%2C%20I%20would%20like%20to%20enquire%20about%20a%20turf%20booking.`}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary btn-lg"
                style={{ width: '100%' }}
              >
                <MessageCircle size={19} />
                Contact on WhatsApp
              </a>
            </div>

            <div className="map-placeholder">
              <div className="map-grid-lines" />
              <div className="map-pin-card">
                <div
                  className="contact-icon-box"
                  style={{ margin: '0 auto 0.9rem', width: 52, height: 52 }}
                >
                  <MapPin size={24} />
                </div>
                <h3 className="display-title" style={{ fontSize: '1.5rem', marginBottom: '0.4rem' }}>
                  Google Maps Location
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginBottom: '1rem' }}>
                  Interactive Google Maps embed placeholder for RK Turf Sports Arena.
                </p>
                <span className="status-badge status-available">Parking &amp; Dugout Access</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Lightbox Modal */}
      {lightboxPhoto && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="modal-card"
            style={{ maxWidth: 820, padding: '1rem' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '0.75rem',
              }}
            >
              <strong style={{ fontSize: '1rem' }}>{lightboxPhoto.caption}</strong>
              <button
                type="button"
                className="icon-action-btn"
                onClick={() => setLightboxPhoto(null)}
                aria-label="Close image preview"
              >
                <X size={16} />
              </button>
            </div>
            <img
              src={lightboxPhoto.src}
              alt={lightboxPhoto.caption}
              style={{ width: '100%', borderRadius: 'var(--radius-md)', maxHeight: '72vh', objectFit: 'cover' }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
