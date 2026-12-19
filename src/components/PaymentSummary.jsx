import React, { useState } from 'react';
import { Check, CheckCircle2, Copy, Info, QrCode, ShieldCheck } from 'lucide-react';
import { TURF_INFO } from '../data/mockData';
import { formatCurrency, formatDurationLabel, formatTime12h } from '../utils/bookingUtils';

export default function PaymentSummary({
  booking,
  advancePercentage,
  onSaveTransactionRef,
}) {
  const [copied, setCopied] = useState(false);
  const [txInput, setTxInput] = useState(booking.transactionRef || '');
  const [savedNotice, setSavedNotice] = useState(false);

  const handleCopy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(TURF_INFO.upiId).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleSubmitRef = (e) => {
    e.preventDefault();
    if (!txInput.trim()) return;
    onSaveTransactionRef(txInput.trim());
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <div className="payment-grid">
      {/* Left: Booking & Price Breakdown */}
      <section className="panel-card">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1.25rem',
            flexWrap: 'wrap',
            gap: '0.5rem',
          }}
        >
          <h2 className="panel-title" style={{ marginBottom: 0 }}>
            <ShieldCheck size={22} className="text-accent" />
            Payment Summary
          </h2>
          <span className="status-badge status-pending">{booking.status || 'Pending Confirmation'}</span>
        </div>

        <div className="summary-rows">
          <div className="summary-row">
            <span>Booking Reference</span>
            <strong className="mono text-accent">{booking.id || 'PREVIEW'}</strong>
          </div>
          <div className="summary-row">
            <span>Customer Name</span>
            <strong>{booking.customerName}</strong>
          </div>
          <div className="summary-row">
            <span>Sport Arena</span>
            <strong>{booking.sport} Turf</strong>
          </div>
          <div className="summary-row">
            <span>Booking Date</span>
            <strong className="mono">{booking.date}</strong>
          </div>
          <div className="summary-row">
            <span>Time Slot</span>
            <strong className="mono">
              {booking.startTime} ({formatTime12h(booking.startTime)}) – {booking.endTime}
            </strong>
          </div>
          <div className="summary-row">
            <span>Duration</span>
            <strong>{formatDurationLabel(booking.durationMinutes)}</strong>
          </div>
          <div className="summary-row">
            <span>Total Price</span>
            <strong className="mono">{formatCurrency(booking.totalAmount)}</strong>
          </div>
          <div className="summary-row">
            <span>Advance Payment Percentage</span>
            <strong className="mono">{advancePercentage}%</strong>
          </div>
          <div className="summary-row">
            <span>Advance Payment Amount</span>
            <strong className="mono text-accent" style={{ fontSize: '1.2rem' }}>
              {formatCurrency(booking.advanceAmount)}
            </strong>
          </div>
          <div className="summary-row" style={{ borderBottom: 'none', paddingBottom: 0 }}>
            <span>Remaining Payment (At Turf)</span>
            <strong className="mono">{formatCurrency(booking.remainingAmount)}</strong>
          </div>
        </div>

        <div className="demo-banner">
          <Info size={18} style={{ flexShrink: 0 }} />
          <span>
            Pay the advance amount to submit your booking request. The remaining amount can be paid
            at the turf.
          </span>
        </div>
      </section>

      {/* Right: UPI & QR Placeholder */}
      <section className="panel-card">
        <h2 className="panel-title">
          <QrCode size={22} className="text-accent" />
          UPI Payment (Demo Preview)
        </h2>

        <div className="upi-box">
          <div className="qr-placeholder" aria-label="Demo UPI QR Code Placeholder">
            <svg viewBox="0 0 120 120" width="128" height="128" aria-hidden="true">
              <rect width="120" height="120" fill="#ffffff" />
              <rect x="8" y="8" width="32" height="32" fill="none" stroke="#080d0a" strokeWidth="6" />
              <rect x="17" y="17" width="14" height="14" fill="#080d0a" />
              <rect x="80" y="8" width="32" height="32" fill="none" stroke="#080d0a" strokeWidth="6" />
              <rect x="89" y="17" width="14" height="14" fill="#080d0a" />
              <rect x="8" y="80" width="32" height="32" fill="none" stroke="#080d0a" strokeWidth="6" />
              <rect x="17" y="89" width="14" height="14" fill="#080d0a" />
              <rect x="48" y="12" width="8" height="8" fill="#080d0a" />
              <rect x="62" y="12" width="8" height="8" fill="#080d0a" />
              <rect x="48" y="28" width="22" height="8" fill="#080d0a" />
              <rect x="12" y="48" width="16" height="8" fill="#080d0a" />
              <rect x="36" y="48" width="14" height="14" fill="#080d0a" />
              <rect x="58" y="48" width="18" height="8" fill="#080d0a" />
              <rect x="84" y="48" width="24" height="12" fill="#080d0a" />
              <rect x="48" y="68" width="12" height="12" fill="#080d0a" />
              <rect x="68" y="68" width="14" height="24" fill="#080d0a" />
              <rect x="90" y="68" width="18" height="10" fill="#080d0a" />
              <rect x="48" y="92" width="14" height="18" fill="#080d0a" />
              <rect x="88" y="88" width="20" height="20" fill="#080d0a" />
            </svg>
            <span style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.06em' }}>
              DEMO UPI QR
            </span>
          </div>

          <div>
            <div style={{ fontWeight: 700 }}>{TURF_INFO.upiName}</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Advance Due:{' '}
              <strong className="mono text-accent">{formatCurrency(booking.advanceAmount)}</strong>
            </div>
          </div>

          <div className="upi-id-bar">
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>UPI ID</div>
              <div className="mono" style={{ fontSize: '0.92rem', color: 'var(--accent)' }}>
                {TURF_INFO.upiId}
              </div>
            </div>
            <button type="button" className="btn btn-primary btn-sm" onClick={handleCopy}>
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? 'Copied!' : 'Copy UPI ID'}
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmitRef}>
          <div className="form-group">
            <label htmlFor="payment-tx-ref" className="form-label">
              Transaction Reference ID (UTR)
            </label>
            <input
              id="payment-tx-ref"
              type="text"
              className="form-control mono"
              placeholder="Enter 12-digit UPI UTR reference"
              value={txInput}
              onChange={(e) => setTxInput(e.target.value)}
              required
            />
            <span className="field-hint">
              Demo preview only: no live payment gateway verification occurs.
            </span>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            Save Reference ID (Demo)
          </button>

          {savedNotice && (
            <div className="slot-feedback-alert success" role="status">
              <CheckCircle2 size={18} />
              <span>Demo transaction reference updated on your booking preview.</span>
            </div>
          )}
        </form>
      </section>
    </div>
  );
}
