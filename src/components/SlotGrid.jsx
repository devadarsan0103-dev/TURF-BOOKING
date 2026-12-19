import React, { useMemo, useState } from 'react';
import { AlertCircle, Calendar, CheckCircle2, Clock, Info } from 'lucide-react';
import { getTodayISO } from '../data/mockData';
import { formatTime12h, getHourSlotStatus } from '../utils/bookingUtils';

export default function SlotGrid({
  sport,
  date,
  selectedStartTime,
  bookings,
  blockedSlots,
  onSportChange,
  onDateChange,
  onSelectSlot,
}) {
  const [slotNotice, setSlotNotice] = useState(null);
  const todayISO = getTodayISO();

  const hours = useMemo(() => Array.from({ length: 24 }, (_, idx) => idx), []);

  const slotsWithStatus = useMemo(() => {
    return hours.map((hour) => {
      const time24 = `${String(hour).padStart(2, '0')}:00`;
      const { status, booking } = getHourSlotStatus({
        date,
        sport,
        hour,
        bookings,
        blockedSlots,
      });
      return { hour, time24, status, booking };
    });
  }, [hours, date, sport, bookings, blockedSlots]);

  const counts = useMemo(() => {
    return slotsWithStatus.reduce(
      (acc, slot) => {
        if (slot.status === 'Available') acc.available += 1;
        else if (slot.status === 'Booked') acc.booked += 1;
        else if (slot.status === 'Pending') acc.pending += 1;
        else acc.unavailable += 1;
        return acc;
      },
      { available: 0, booked: 0, pending: 0, unavailable: 0 }
    );
  }, [slotsWithStatus]);

  const selectedHour = selectedStartTime ? Number(selectedStartTime.split(':')[0]) : null;

  const handleSlotClick = (slot) => {
    if (slot.status === 'Booked') {
      setSlotNotice({
        type: 'error',
        text: 'This slot is already booked. Please select another time.',
      });
      return;
    }

    if (slot.status === 'Pending') {
      setSlotNotice({
        type: 'warning',
        text: `${slot.time24} currently has a pending confirmation request. Please choose an available green slot.`,
      });
      return;
    }

    if (slot.status === 'Unavailable') {
      setSlotNotice({
        type: 'error',
        text: `${slot.time24} is blocked for maintenance or private tournament use.`,
      });
      return;
    }

    setSlotNotice({
      type: 'success',
      text: `Selected ${slot.time24} (${formatTime12h(slot.time24)}) for ${sport} Turf on ${date}.`,
    });
    onSelectSlot(slot.time24);
  };

  return (
    <section className="slot-section panel-card" aria-label="Demo Slot Availability">
      <div className="slot-controls-bar">
        <div>
          <h2 className="panel-title" style={{ marginBottom: '0.35rem' }}>
            <Clock size={22} className="text-accent" />
            24/7 Slot Availability
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Click any green available slot to auto-fill your start time below.
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: '0.4rem' }}>
            {['Cricket', 'Football'].map((item) => (
              <button
                key={item}
                type="button"
                className={`duration-chip ${sport === item ? 'active' : ''}`}
                onClick={() => {
                  onSportChange(item);
                  setSlotNotice(null);
                }}
              >
                {item}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Calendar size={16} className="text-accent" />
            <input
              type="date"
              className="form-control"
              style={{ width: 'auto', padding: '0.48rem 0.75rem' }}
              min={todayISO}
              value={date}
              onChange={(e) => {
                if (e.target.value >= todayISO) {
                  onDateChange(e.target.value);
                  setSlotNotice(null);
                }
              }}
              aria-label="Availability Date"
            />
          </div>
        </div>
      </div>

      <div className="demo-banner" style={{ marginBottom: '1.15rem' }}>
        <Info size={17} style={{ flexShrink: 0 }} />
        <span>
          <strong>Demo Availability Only:</strong> Slot statuses below use sample frontend data
          until the live FastAPI + Supabase backend is connected.
        </span>
      </div>

      <div className="slot-controls-bar" style={{ marginBottom: '1rem' }}>
        <div className="slot-counts-row">
          <span className="slot-stat-pill">
            <span className="slot-dot available" />
            Available: <strong>{counts.available}</strong>
          </span>
          <span className="slot-stat-pill">
            <span className="slot-dot booked" />
            Booked: <strong>{counts.booked}</strong>
          </span>
          <span className="slot-stat-pill">
            <span className="slot-dot pending" />
            Pending: <strong>{counts.pending}</strong>
          </span>
          <span className="slot-stat-pill">
            <span className="slot-dot unavailable" />
            Unavailable: <strong>{counts.unavailable}</strong>
          </span>
        </div>
      </div>

      <div className="slot-grid">
        {slotsWithStatus.map((slot) => {
          const statusClass = `is-${slot.status.toLowerCase()}`;
          const isSelected = slot.status === 'Available' && selectedHour === slot.hour;

          return (
            <button
              key={slot.hour}
              type="button"
              onClick={() => handleSlotClick(slot)}
              className={`slot-card ${statusClass} ${isSelected ? 'is-selected' : ''}`}
              aria-pressed={isSelected}
            >
              <span className="slot-time-text">{slot.time24}</span>
              <span className="slot-sub-text">{formatTime12h(slot.time24)}</span>
              <span className="slot-state-label">
                {isSelected ? 'Selected' : slot.status}
              </span>
            </button>
          );
        })}
      </div>

      {slotNotice && (
        <div className={`slot-feedback-alert ${slotNotice.type}`} role="status">
          {slotNotice.type === 'success' ? (
            <CheckCircle2 size={18} style={{ flexShrink: 0 }} />
          ) : (
            <AlertCircle size={18} style={{ flexShrink: 0 }} />
          )}
          <span>{slotNotice.text}</span>
        </div>
      )}
    </section>
  );
}
