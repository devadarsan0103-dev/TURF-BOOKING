import React, { useMemo, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { Bell, Calendar, Lock, Menu, Unlock } from 'lucide-react';
import AdminSidebar from '../components/AdminSidebar';
import ConfirmModal from '../components/ConfirmModal';
import NotificationPanel from '../components/NotificationPanel';
import { useTurf } from '../context/TurfContext';
import { getOffsetDateISO, getTodayISO } from '../data/mockData';
import { formatTime12h, getHourSlotStatus } from '../utils/bookingUtils';
import '../styles/dashboard.css';

export default function SlotManagement() {
  const {
    isAdminAuthenticated,
    bookings,
    blockedSlots,
    toggleBlockSlot,
    notifications,
    unreadCount,
    markNotificationRead,
    markAllNotificationsRead,
  } = useTurf();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [selectedSport, setSelectedSport] = useState('Cricket');
  const [selectedDate, setSelectedDate] = useState(getTodayISO());
  const [pendingToggle, setPendingToggle] = useState(null);

  const weekDays = useMemo(() => {
    return Array.from({ length: 7 }, (_, i) => {
      const iso = getOffsetDateISO(i);
      const d = new Date(`${iso}T00:00:00`);
      const dayLabel = d.toLocaleDateString('en-US', { weekday: 'short' });
      const dateLabel = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      let occupiedCount = 0;
      let availableCount = 0;

      for (let h = 0; h < 24; h += 1) {
        const { status } = getHourSlotStatus({
          date: iso,
          sport: selectedSport,
          hour: h,
          bookings,
          blockedSlots,
        });
        if (status === 'Available') availableCount += 1;
        else occupiedCount += 1;
      }

      return { iso, dayLabel, dateLabel, occupiedCount, availableCount };
    });
  }, [selectedSport, bookings, blockedSlots]);

  const dailySlots = useMemo(() => {
    return Array.from({ length: 24 }, (_, hour) => {
      const time24 = `${String(hour).padStart(2, '0')}:00`;
      const { status, booking } = getHourSlotStatus({
        date: selectedDate,
        sport: selectedSport,
        hour,
        bookings,
        blockedSlots,
      });
      return { hour, time24, status, booking };
    });
  }, [selectedDate, selectedSport, bookings, blockedSlots]);

  const daySummary = useMemo(() => {
    const available = dailySlots.filter((s) => s.status === 'Available').length;
    const occupied = dailySlots.filter((s) => s.status === 'Booked' || s.status === 'Pending').length;
    const blocked = dailySlots.filter((s) => s.status === 'Unavailable').length;
    return { available, occupied, blocked };
  }, [dailySlots]);

  if (!isAdminAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  const handleSlotAction = (slot) => {
    if (slot.status === 'Booked' || slot.status === 'Pending') return;
    setPendingToggle(slot);
  };

  const confirmToggle = () => {
    if (!pendingToggle) return;
    toggleBlockSlot(selectedDate, selectedSport, pendingToggle.hour);
    setPendingToggle(null);
  };

  return (
    <div className="admin-shell page-enter">
      <AdminSidebar
        mobileOpen={sidebarOpen}
        onCloseMobile={() => setSidebarOpen(false)}
      />

      <div className="admin-main">
        <header className="admin-topbar">
          <div className="admin-topbar-left">
            <button
              type="button"
              className="admin-mobile-toggle"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
            >
              <Menu size={20} />
            </button>
            <div>
              <h1 className="display-title" style={{ fontSize: '1.65rem' }}>
                Slot Management
              </h1>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                Block or unblock 24/7 time slots &amp; inspect weekly availability
              </span>
            </div>
          </div>

          <div className="admin-topbar-right">
            <button
              type="button"
              className="notif-bell-btn"
              aria-label="Toggle notifications"
              onClick={() => setNotifOpen((prev) => !prev)}
            >
              <Bell size={19} />
              {unreadCount > 0 && <span className="notif-badge">{unreadCount}</span>}
            </button>
            {notifOpen && (
              <NotificationPanel
                compact
                notifications={notifications}
                unreadCount={unreadCount}
                onMarkRead={markNotificationRead}
                onMarkAllRead={markAllNotificationsRead}
              />
            )}
          </div>
        </header>

        <main className="admin-content">
          {/* Weekly Calendar Strip */}
          <section className="panel-card">
            <div className="slot-controls-bar">
              <div>
                <h2 className="panel-title" style={{ marginBottom: '0.25rem' }}>
                  <Calendar size={20} className="text-accent" />
                  Weekly Availability Overview
                </h2>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  Select a day from the calendar strip or use the date picker.
                </p>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', alignItems: 'center' }}>
                {['Cricket', 'Football'].map((sport) => (
                  <button
                    key={sport}
                    type="button"
                    className={`duration-chip ${selectedSport === sport ? 'active' : ''}`}
                    onClick={() => setSelectedSport(sport)}
                  >
                    {sport}
                  </button>
                ))}
                <input
                  type="date"
                  className="form-control"
                  style={{ width: 'auto', padding: '0.48rem 0.75rem' }}
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  aria-label="Select date for slot management"
                />
              </div>
            </div>

            <div className="week-strip">
              {weekDays.map((day) => (
                <button
                  key={day.iso}
                  type="button"
                  onClick={() => setSelectedDate(day.iso)}
                  className={`week-day-btn ${selectedDate === day.iso ? 'active' : ''}`}
                >
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                    {day.dayLabel}
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '0.96rem', margin: '0.2rem 0' }}>
                    {day.dateLabel}
                  </div>
                  <div style={{ fontSize: '0.74rem', color: 'var(--accent)' }}>
                    {day.availableCount} free
                  </div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                    {day.occupiedCount} occupied/blocked
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* Daily Slots Matrix */}
          <section className="panel-card">
            <div className="slot-controls-bar">
              <div>
                <h2 className="panel-title" style={{ marginBottom: '0.25rem' }}>
                  Daily 24-Hour Slots ({selectedSport} &bull; {selectedDate})
                </h2>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  Click any Available (Green) slot to block it, or any Blocked (Grey) slot to
                  unblock it.
                </p>
              </div>

              <div className="slot-counts-row">
                <span className="slot-stat-pill">
                  <span className="slot-dot available" />
                  Available: <strong>{daySummary.available}</strong>
                </span>
                <span className="slot-stat-pill">
                  <span className="slot-dot booked" />
                  Occupied: <strong>{daySummary.occupied}</strong>
                </span>
                <span className="slot-stat-pill">
                  <span className="slot-dot unavailable" />
                  Blocked: <strong>{daySummary.blocked}</strong>
                </span>
              </div>
            </div>

            <div className="slot-grid">
              {dailySlots.map((slot) => {
                const statusClass = `is-${slot.status.toLowerCase()}`;
                const canToggle = slot.status === 'Available' || slot.status === 'Unavailable';
                return (
                  <button
                    key={slot.hour}
                    type="button"
                    disabled={!canToggle}
                    onClick={() => handleSlotAction(slot)}
                    className={`slot-card ${statusClass}`}
                    style={{ cursor: canToggle ? 'pointer' : 'not-allowed' }}
                  >
                    <div
                      style={{
                        width: '100%',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <span className="slot-time-text">{slot.time24}</span>
                      {slot.status === 'Unavailable' && <Lock size={13} />}
                      {slot.status === 'Available' && <Unlock size={13} style={{ opacity: 0.65 }} />}
                    </div>
                    <span className="slot-sub-text">{formatTime12h(slot.time24)}</span>
                    <span className="slot-state-label">
                      {slot.status === 'Unavailable'
                        ? 'Blocked (Click to Unblock)'
                        : slot.status === 'Available'
                        ? 'Available (Click to Block)'
                        : `${slot.status} • ${slot.booking?.customerName?.split(' ')[0] || ''}`}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        </main>
      </div>

      <ConfirmModal
        isOpen={Boolean(pendingToggle)}
        title={pendingToggle?.status === 'Unavailable' ? 'Unblock Time Slot?' : 'Block Time Slot?'}
        message={
          pendingToggle
            ? `Do you want to ${
                pendingToggle.status === 'Unavailable' ? 'unblock' : 'block'
              } ${pendingToggle.time24} (${formatTime12h(pendingToggle.time24)}) for ${selectedSport} on ${selectedDate}?`
            : ''
        }
        confirmLabel={pendingToggle?.status === 'Unavailable' ? 'Unblock Slot' : 'Block Slot'}
        variant={pendingToggle?.status === 'Unavailable' ? 'primary' : 'danger'}
        onConfirm={confirmToggle}
        onCancel={() => setPendingToggle(null)}
      />
    </div>
  );
}
