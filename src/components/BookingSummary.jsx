import React from 'react';
import { Link } from 'react-router-dom';
import { CreditCard, Receipt, Tag } from 'lucide-react';
import {
  formatCurrency,
  formatDurationLabel,
  formatEndTimeDisplay,
  formatTime12h,
} from '../utils/bookingUtils';

export default function BookingSummary({
  sport,
  date,
  startTime,
  durationMinutes,
  priceBreakdown,
  advancePercentage,
}) {
  const endTime = formatEndTimeDisplay(startTime, durationMinutes);

  return (
    <aside className="panel-card summary-sticky" aria-label="Live Booking Summary">
      <h2 className="panel-title">
        <Receipt size={22} className="text-accent" />
        Booking Summary
      </h2>

      <div className="summary-rows">
        <div className="summary-row">
          <span>Selected Sport</span>
          <strong>{sport} Turf</strong>
        </div>
        <div className="summary-row">
          <span>Booking Date</span>
          <strong className="mono">{date || '—'}</strong>
        </div>
        <div className="summary-row">
          <span>Start Time</span>
          <strong className="mono">
            {startTime} ({formatTime12h(startTime)})
          </strong>
        </div>
        <div className="summary-row">
          <span>End Time</span>
          <strong className="mono">{endTime}</strong>
        </div>
        <div className="summary-row">
          <span>Total Duration</span>
          <strong>{formatDurationLabel(durationMinutes)}</strong>
        </div>
        <div className="summary-row" style={{ borderBottom: 'none', paddingBottom: 0 }}>
          <span>Rate Tier</span>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              color: 'var(--accent)',
              fontSize: '0.84rem',
              fontWeight: 600,
            }}
          >
            <Tag size={13} />
            {priceBreakdown.appliedPeriod}
          </span>
        </div>
      </div>

      <div className="summary-total-box">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>Total Amount</span>
          <strong className="mono" style={{ fontSize: '1.15rem' }}>
            {formatCurrency(priceBreakdown.totalAmount)}
          </strong>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: '0.55rem',
            borderTop: '1px solid var(--border-subtle)',
          }}
        >
          <span style={{ color: 'var(--accent)', fontWeight: 600, fontSize: '0.95rem' }}>
            Advance Amount ({advancePercentage}%)
          </span>
          <strong className="mono text-accent" style={{ fontSize: '1.35rem' }}>
            {formatCurrency(priceBreakdown.advanceAmount)}
          </strong>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
            Remaining Amount
          </span>
          <strong className="mono">{formatCurrency(priceBreakdown.remainingAmount)}</strong>
        </div>
      </div>

      <Link
        to="/payment"
        className="btn btn-outline-accent"
        style={{ width: '100%', marginTop: '1.1rem' }}
      >
        <CreditCard size={17} />
        Open Full Payment Screen
      </Link>
    </aside>
  );
}
