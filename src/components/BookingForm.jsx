import React, { useState } from 'react';
import {
  Check,
  Copy,
  CreditCard,
  ShieldAlert,
  Sparkles,
  User,
} from 'lucide-react';
import { DURATION_OPTIONS, TURF_INFO, getTodayISO } from '../data/mockData';
import { formatCurrency } from '../utils/bookingUtils';

export default function BookingForm({
  formData,
  priceBreakdown,
  pricing,
  errors,
  slotConflictMessage,
  onFieldChange,
  onSubmit,
}) {
  const [copiedUpi, setCopiedUpi] = useState(false);
  const todayISO = getTodayISO();

  const handleCopyUpi = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(TURF_INFO.upiId).catch(() => {});
    }
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 1800);
  };

  return (
    <form className="panel-card" onSubmit={onSubmit} noValidate>
      <h2 className="panel-title">
        <Sparkles size={22} className="text-accent" />
        Reservation Details
      </h2>

      {/* Field 1: Select Sport */}
      <div className="form-section-title">1. Select Sport</div>
      <div className="sport-toggle-grid">
        {[
          {
            name: 'Cricket',
            sub: `${formatCurrency(pricing.cricketHourly)}/hr base`,
            badge: 'Box Arena',
          },
          {
            name: 'Football',
            sub: `${formatCurrency(pricing.footballHourly)}/hr base`,
            badge: '7-a-Side Pitch',
          },
        ].map((item) => (
          <button
            key={item.name}
            type="button"
            className={`sport-option-btn ${formData.sport === item.name ? 'active' : ''}`}
            onClick={() => onFieldChange('sport', item.name)}
          >
            <div>
              <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>{item.name}</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{item.sub}</div>
            </div>
            <span className="status-badge status-available">{item.badge}</span>
          </button>
        ))}
      </div>

      {/* Field 2 & 3: Date & 24-Hour Start Time */}
      <div className="form-section-title">2. Select Date &amp; Start Time (24/7)</div>
      <div className="form-grid-2">
        <div className="form-group">
          <label htmlFor="booking-date" className="form-label">
            Select Date
          </label>
          <input
            id="booking-date"
            type="date"
            min={todayISO}
            className={`form-control ${errors.date ? 'has-error' : ''}`}
            value={formData.date}
            onChange={(e) => onFieldChange('date', e.target.value)}
            required
          />
          {errors.date && <span className="field-error">{errors.date}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="booking-time" className="form-label">
            Start Time (24-Hour Format)
          </label>
          <input
            id="booking-time"
            type="time"
            step="1800"
            className={`form-control mono ${errors.startTime ? 'has-error' : ''}`}
            value={formData.startTime}
            onChange={(e) => onFieldChange('startTime', e.target.value)}
            required
          />
          <span className="field-hint">Open 00:00 – 23:59 daily (24/7)</span>
          {errors.startTime && <span className="field-error">{errors.startTime}</span>}
        </div>
      </div>

      {slotConflictMessage && (
        <div className="slot-feedback-alert error" style={{ marginTop: 0, marginBottom: '1rem' }}>
          <ShieldAlert size={18} style={{ flexShrink: 0 }} />
          <span>{slotConflictMessage}</span>
        </div>
      )}

      {/* Field 4: Select Duration */}
      <div className="form-section-title">3. Select Duration</div>
      <div className="form-group">
        <div className="duration-chips">
          {DURATION_OPTIONS.map((opt) => (
            <button
              key={String(opt.value)}
              type="button"
              className={`duration-chip ${formData.durationOption === opt.value ? 'active' : ''}`}
              onClick={() => onFieldChange('durationOption', opt.value)}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {formData.durationOption === 'custom' && (
          <div style={{ marginTop: '0.85rem' }}>
            <label htmlFor="custom-minutes" className="form-label">
              Custom Duration (in minutes, 30 to 480)
            </label>
            <input
              id="custom-minutes"
              type="number"
              min="30"
              max="480"
              step="15"
              className={`form-control mono ${errors.customMinutes ? 'has-error' : ''}`}
              value={formData.customMinutes}
              onChange={(e) => onFieldChange('customMinutes', e.target.value)}
              placeholder="e.g. 150 for 2h 30m"
            />
            {errors.customMinutes && <span className="field-error">{errors.customMinutes}</span>}
          </div>
        )}
      </div>

      {/* Field 5: Customer Details */}
      <div className="form-section-title">
        <User size={14} style={{ display: 'inline', marginRight: 6 }} />
        4. Customer Details
      </div>
      <div className="form-group">
        <label htmlFor="customer-name" className="form-label">
          Full Name
        </label>
        <input
          id="customer-name"
          type="text"
          className={`form-control ${errors.customerName ? 'has-error' : ''}`}
          placeholder="Enter your full name"
          value={formData.customerName}
          onChange={(e) => onFieldChange('customerName', e.target.value)}
          required
        />
        {errors.customerName && <span className="field-error">{errors.customerName}</span>}
      </div>

      <div className="form-grid-2">
        <div className="form-group">
          <label htmlFor="customer-mobile" className="form-label">
            Mobile Number
          </label>
          <input
            id="customer-mobile"
            type="tel"
            className={`form-control mono ${errors.mobile ? 'has-error' : ''}`}
            placeholder="10-digit mobile number"
            value={formData.mobile}
            onChange={(e) => onFieldChange('mobile', e.target.value)}
            required
          />
          {errors.mobile && <span className="field-error">{errors.mobile}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="customer-email" className="form-label">
            Email Address
          </label>
          <input
            id="customer-email"
            type="email"
            className={`form-control ${errors.email ? 'has-error' : ''}`}
            placeholder="you@example.com"
            value={formData.email}
            onChange={(e) => onFieldChange('email', e.target.value)}
            required
          />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </div>
      </div>

      {/* Field 6: Payment Details */}
      <div className="form-section-title">
        <CreditCard size={14} style={{ display: 'inline', marginRight: 6 }} />
        5. Payment Details (Advance UPI Demo)
      </div>

      <div className="summary-total-box" style={{ marginBottom: '1rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
          <span style={{ color: 'var(--text-secondary)' }}>Total Booking Amount</span>
          <strong className="mono">{formatCurrency(priceBreakdown.totalAmount)}</strong>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
          <span style={{ color: 'var(--text-secondary)' }}>
            Advance Payment ({pricing.advancePercentage}%)
          </span>
          <strong className="mono text-accent">{formatCurrency(priceBreakdown.advanceAmount)}</strong>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
          <span style={{ color: 'var(--text-secondary)' }}>Remaining Amount (Pay at Turf)</span>
          <strong className="mono">{formatCurrency(priceBreakdown.remainingAmount)}</strong>
        </div>
      </div>

      <div className="upi-id-bar" style={{ marginBottom: '1rem' }}>
        <div>
          <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
            UPI Payment ID (Demo Placeholder)
          </div>
          <div className="mono" style={{ fontSize: '0.92rem', color: 'var(--accent)' }}>
            {TURF_INFO.upiId}
          </div>
        </div>
        <button type="button" className="btn btn-secondary btn-sm" onClick={handleCopyUpi}>
          {copiedUpi ? <Check size={14} /> : <Copy size={14} />}
          {copiedUpi ? 'Copied' : 'Copy UPI'}
        </button>
      </div>

      <div className="form-group">
        <label htmlFor="tx-ref" className="form-label">
          Transaction Reference ID (UTR / UPI Ref)
        </label>
        <input
          id="tx-ref"
          type="text"
          className={`form-control mono ${errors.transactionRef ? 'has-error' : ''}`}
          placeholder="e.g. UPI409812349901"
          value={formData.transactionRef}
          onChange={(e) => onFieldChange('transactionRef', e.target.value)}
          required
        />
        <span className="field-hint">
          Frontend demonstration only — no real payment gateway is charged.
        </span>
        {errors.transactionRef && <span className="field-error">{errors.transactionRef}</span>}
      </div>

      <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: '0.5rem' }}>
        CONFIRM BOOKING REQUEST
      </button>
    </form>
  );
}
