import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2, CreditCard, Info, X } from 'lucide-react';
import BookingForm from '../components/BookingForm';
import BookingSummary from '../components/BookingSummary';
import SlotGrid from '../components/SlotGrid';
import { useTurf } from '../context/TurfContext';
import { getTodayISO } from '../data/mockData';
import {
  calculateBookingPrice,
  formatCurrency,
  formatDurationLabel,
  formatEndTimeDisplay,
  formatTime12h,
  getHourSlotStatus,
  timeToMinutes,
} from '../utils/bookingUtils';
import '../styles/booking.css';

export default function Booking() {
  const [searchParams] = useSearchParams();
  const { bookings, pricing, blockedSlots, addBooking } = useTurf();

  const initialSport = searchParams.get('sport') === 'Football' ? 'Football' : 'Cricket';
  const todayISO = getTodayISO();

  const [formData, setFormData] = useState({
    sport: initialSport,
    date: todayISO,
    startTime: '17:00',
    durationOption: 60,
    customMinutes: '90',
    customerName: '',
    mobile: '',
    email: '',
    transactionRef: '',
  });

  const [errors, setErrors] = useState({});
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  useEffect(() => {
    const paramSport = searchParams.get('sport');
    if (paramSport === 'Cricket' || paramSport === 'Football') {
      setFormData((prev) => ({ ...prev, sport: paramSport }));
    }
  }, [searchParams]);

  const effectiveDurationMinutes = useMemo(() => {
    if (formData.durationOption === 'custom') {
      const parsed = Number(formData.customMinutes);
      return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
    }
    return Number(formData.durationOption);
  }, [formData.durationOption, formData.customMinutes]);

  const priceBreakdown = useMemo(
    () =>
      calculateBookingPrice(
        formData.sport,
        formData.startTime,
        effectiveDurationMinutes,
        pricing
      ),
    [formData.sport, formData.startTime, effectiveDurationMinutes, pricing]
  );

  // Check if selected start time + duration overlaps any Booked or Unavailable hour
  const slotConflictMessage = useMemo(() => {
    if (!formData.startTime || !formData.date || effectiveDurationMinutes <= 0) return null;
    const startMin = timeToMinutes(formData.startTime);
    const startHour = Math.floor(startMin / 60);
    const hoursSpanned = Math.max(1, Math.ceil((startMin % 60 + effectiveDurationMinutes) / 60));

    for (let i = 0; i < hoursSpanned; i += 1) {
      const hr = (startHour + i) % 24;
      const { status } = getHourSlotStatus({
        date: formData.date,
        sport: formData.sport,
        hour: hr,
        bookings,
        blockedSlots,
      });

      if (status === 'Booked') {
        return `Selected window overlaps a booked slot (${String(hr).padStart(2, '0')}:00). This slot is already booked. Please select another time.`;
      }
      if (status === 'Unavailable') {
        return `Selected window overlaps a blocked maintenance slot (${String(hr).padStart(2, '0')}:00). Please choose another time.`;
      }
    }
    return null;
  }, [formData.date, formData.sport, formData.startTime, effectiveDurationMinutes, bookings, blockedSlots]);

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = () => {
    const nextErrors = {};

    if (!formData.date || formData.date < todayISO) {
      nextErrors.date = 'Please select today or a future date.';
    }
    if (!formData.startTime) {
      nextErrors.startTime = 'Please select a start time.';
    }
    if (formData.durationOption === 'custom') {
      const mins = Number(formData.customMinutes);
      if (!Number.isFinite(mins) || mins < 30 || mins > 480) {
        nextErrors.customMinutes = 'Custom duration must be between 30 and 480 minutes.';
      }
    }
    if (!formData.customerName.trim() || formData.customerName.trim().length < 2) {
      nextErrors.customerName = 'Please enter your full name.';
    }
    if (!/^\d{10}$/.test(formData.mobile.trim())) {
      nextErrors.mobile = 'Please enter a valid 10-digit mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.transactionRef.trim() || formData.transactionRef.trim().length < 4) {
      nextErrors.transactionRef = 'Please enter a demo UPI transaction reference ID (min 4 chars).';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0 && !slotConflictMessage;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const endTime = formatEndTimeDisplay(formData.startTime, effectiveDurationMinutes);
    const created = addBooking({
      customerName: formData.customerName.trim(),
      mobile: formData.mobile.trim(),
      email: formData.email.trim(),
      sport: formData.sport,
      date: formData.date,
      startTime: formData.startTime,
      durationMinutes: effectiveDurationMinutes,
      endTime,
      totalAmount: priceBreakdown.totalAmount,
      advanceAmount: priceBreakdown.advanceAmount,
      remainingAmount: priceBreakdown.remainingAmount,
      transactionRef: formData.transactionRef.trim(),
    });

    setConfirmedBooking(created);
  };

  return (
    <div className="page-enter">
      <section className="page-hero-bar">
        <div className="container">
          <span className="section-eyebrow">24/7 Online Reservations</span>
          <h1 className="section-heading">BOOK YOUR GAME</h1>
          <p className="section-subtitle">
            Choose your sport, date and preferred time to reserve your slot.
          </p>
        </div>
      </section>

      <div className="container" style={{ paddingTop: '2rem' }}>
        <SlotGrid
          sport={formData.sport}
          date={formData.date}
          selectedStartTime={formData.startTime}
          bookings={bookings}
          blockedSlots={blockedSlots}
          onSportChange={(sport) => handleFieldChange('sport', sport)}
          onDateChange={(date) => handleFieldChange('date', date)}
          onSelectSlot={(time) => handleFieldChange('startTime', time)}
        />

        <div className="booking-layout">
          <BookingForm
            formData={formData}
            priceBreakdown={priceBreakdown}
            pricing={pricing}
            errors={errors}
            slotConflictMessage={slotConflictMessage}
            onFieldChange={handleFieldChange}
            onSubmit={handleSubmit}
          />

          <BookingSummary
            sport={formData.sport}
            date={formData.date}
            startTime={formData.startTime}
            durationMinutes={effectiveDurationMinutes}
            priceBreakdown={priceBreakdown}
            advancePercentage={pricing.advancePercentage}
          />
        </div>
      </div>

      {/* Booking Success Modal */}
      {confirmedBooking && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="booking-modal-title">
          <div className="modal-card">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: '1rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div className="stat-icon-box" style={{ width: 44, height: 44 }}>
                  <CheckCircle2 size={24} />
                </div>
                <div>
                  <h2 id="booking-modal-title" className="display-title" style={{ fontSize: '1.7rem' }}>
                    Booking Request Submitted
                  </h2>
                  <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    Demo Confirmation Summary
                  </span>
                </div>
              </div>
              <button
                type="button"
                className="icon-action-btn"
                onClick={() => setConfirmedBooking(null)}
                aria-label="Close confirmation modal"
              >
                <X size={16} />
              </button>
            </div>

            <div className="demo-banner" style={{ marginBottom: '1.25rem' }}>
              <Info size={18} style={{ flexShrink: 0 }} />
              <span>
                Frontend preview only: this request is stored locally in your browser. No actual
                booking or payment has been processed.
              </span>
            </div>

            <div className="summary-rows">
              <div className="summary-row">
                <span>Booking Reference Number</span>
                <strong className="mono text-accent">{confirmedBooking.id}</strong>
              </div>
              <div className="summary-row">
                <span>Customer Name</span>
                <strong>{confirmedBooking.customerName}</strong>
              </div>
              <div className="summary-row">
                <span>Sport</span>
                <strong>{confirmedBooking.sport} Turf</strong>
              </div>
              <div className="summary-row">
                <span>Date</span>
                <strong className="mono">{confirmedBooking.date}</strong>
              </div>
              <div className="summary-row">
                <span>Time</span>
                <strong className="mono">
                  {confirmedBooking.startTime} ({formatTime12h(confirmedBooking.startTime)}) –{' '}
                  {confirmedBooking.endTime}
                </strong>
              </div>
              <div className="summary-row">
                <span>Duration</span>
                <strong>{formatDurationLabel(confirmedBooking.durationMinutes)}</strong>
              </div>
              <div className="summary-row">
                <span>Advance Amount</span>
                <strong className="mono text-accent">
                  {formatCurrency(confirmedBooking.advanceAmount)}
                </strong>
              </div>
              <div className="summary-row" style={{ borderBottom: 'none', paddingBottom: 0 }}>
                <span>Booking Status</span>
                <span className="status-badge status-pending">{confirmedBooking.status}</span>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <Link to="/payment" className="btn btn-primary" style={{ flex: 1 }}>
                <CreditCard size={17} />
                View Payment Summary
              </Link>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setConfirmedBooking(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
