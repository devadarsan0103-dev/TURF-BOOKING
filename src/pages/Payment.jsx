import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Info } from 'lucide-react';
import PaymentSummary from '../components/PaymentSummary';
import { useTurf } from '../context/TurfContext';
import { getTodayISO } from '../data/mockData';
import '../styles/booking.css';

export default function Payment() {
  const { latestBookingDraft, setLatestBookingDraft, bookings, pricing } = useTurf();

  const activeBooking = latestBookingDraft ||
    bookings[0] || {
      id: 'RKT-DEMO',
      customerName: 'Guest Player (Preview)',
      sport: 'Cricket',
      date: getTodayISO(),
      startTime: '18:00',
      endTime: '19:00',
      durationMinutes: 60,
      totalAmount: pricing.cricketHourly,
      advanceAmount: Math.round((pricing.cricketHourly * pricing.advancePercentage) / 100),
      remainingAmount:
        pricing.cricketHourly -
        Math.round((pricing.cricketHourly * pricing.advancePercentage) / 100),
      transactionRef: '',
      status: 'Pending Confirmation',
    };

  const handleSaveRef = (refId) => {
    setLatestBookingDraft({
      ...activeBooking,
      transactionRef: refId,
    });
  };

  return (
    <div className="page-enter">
      <section className="page-hero-bar">
        <div className="container">
          <Link
            to="/booking"
            className="btn btn-secondary btn-sm"
            style={{ marginBottom: '1rem' }}
          >
            <ArrowLeft size={15} />
            Back to Slot Booking
          </Link>
          <h1 className="section-heading">PAYMENT SUMMARY</h1>
          <p className="section-subtitle">
            Review your advance UPI payment details and submit your transaction reference.
          </p>
        </div>
      </section>

      <div className="container">
        {!latestBookingDraft && (
          <div className="demo-banner" style={{ marginTop: '1.75rem' }}>
            <Info size={18} style={{ flexShrink: 0 }} />
            <span>
              Showing a sample booking preview. Submit a form on the{' '}
              <Link to="/booking" className="text-accent" style={{ textDecoration: 'underline' }}>
                Book a Slot
              </Link>{' '}
              page to load your own reservation here.
            </span>
          </div>
        )}

        <PaymentSummary
          booking={activeBooking}
          advancePercentage={pricing.advancePercentage}
          onSaveTransactionRef={handleSaveRef}
        />
      </div>
    </div>
  );
}
