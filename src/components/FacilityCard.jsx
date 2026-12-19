import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { formatCurrency } from '../utils/bookingUtils';

export default function FacilityCard({
  sport,
  title,
  tag,
  description,
  image,
  hourlyRate,
  specs,
  buttonLabel,
}) {
  return (
    <article className="facility-card">
      <div className="facility-image-wrap">
        <img src={image} alt={title} loading="lazy" />
        <span className="facility-tag">{tag}</span>
        <span className="facility-price-pill">From {formatCurrency(hourlyRate)}/hr</span>
      </div>

      <div className="facility-body">
        <h3 className="facility-title">{title}</h3>
        <p className="facility-desc">{description}</p>

        <ul className="facility-specs">
          {specs.map((spec) => (
            <li key={spec}>
              <CheckCircle2 size={15} className="text-accent" style={{ flexShrink: 0 }} />
              <span>{spec}</span>
            </li>
          ))}
        </ul>

        <div className="facility-footer">
          <Link to={`/booking?sport=${sport}`} className="btn btn-primary" style={{ width: '100%' }}>
            {buttonLabel}
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </article>
  );
}
