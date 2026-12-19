import React from 'react';
import rkLogo from '../assets/images/rk-turf-logo.png';

export default function BrandLogo({ subtitle = '24/7 Sports Arena', compact = false }) {
  return (
    <span className="brand-logo">
      <span className={`brand-emblem-box ${compact ? 'compact' : ''}`}>
        <img src={rkLogo} alt="RK Turf Eagle Logo" className="brand-emblem-img" />
      </span>
      <span className="brand-text" style={{ textAlign: 'left' }}>
        <span className="brand-name" style={compact ? { fontSize: '1.22rem' } : undefined}>
          RK TURF
        </span>
        <span className="brand-sub">{subtitle}</span>
      </span>
    </span>
  );
}
