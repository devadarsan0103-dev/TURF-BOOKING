import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { Bell, CheckCircle2, IndianRupee, Menu, RotateCcw, Save } from 'lucide-react';
import AdminSidebar from '../components/AdminSidebar';
import NotificationPanel from '../components/NotificationPanel';
import { useTurf } from '../context/TurfContext';
import { DEFAULT_PRICING } from '../data/mockData';
import { formatCurrency } from '../utils/bookingUtils';
import '../styles/dashboard.css';

export default function PricingManagement() {
  const {
    isAdminAuthenticated,
    pricing,
    updatePricing,
    resetPricing,
    notifications,
    unreadCount,
    markNotificationRead,
    markAllNotificationsRead,
  } = useTurf();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [draft, setDraft] = useState(pricing);
  const [savedMsg, setSavedMsg] = useState('');

  if (!isAdminAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  const handlePeriodChange = (id, field, value) => {
    setDraft((prev) => ({
      ...prev,
      specialPeriods: prev.specialPeriods.map((p) =>
        p.id === id ? { ...p, [field]: value } : p
      ),
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    updatePricing({
      cricketHourly: Math.max(100, Number(draft.cricketHourly)),
      footballHourly: Math.max(100, Number(draft.footballHourly)),
      advancePercentage: Math.min(100, Math.max(5, Number(draft.advancePercentage))),
      specialPeriods: draft.specialPeriods.map((p) => ({
        ...p,
        startHour: Math.min(23, Math.max(0, Number(p.startHour))),
        endHour: Math.min(23, Math.max(0, Number(p.endHour))),
        multiplier: Math.max(0.5, Number(p.multiplier)),
      })),
    });
    setSavedMsg('Pricing configuration saved to frontend state and reflected on the Booking page.');
    setTimeout(() => setSavedMsg(''), 3500);
  };

  const handleReset = () => {
    resetPricing();
    setDraft(DEFAULT_PRICING);
    setSavedMsg('Pricing reset to default arena rates.');
    setTimeout(() => setSavedMsg(''), 3500);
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
                Pricing Management
              </h1>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                Configure Cricket &amp; Football hourly rates, advance %, and time-period tiers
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
          <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div className="pricing-grid">
              {/* Base Hourly Rates */}
              <section className="panel-card">
                <h2 className="panel-title">
                  <IndianRupee size={20} className="text-accent" />
                  Base Hourly Rates &amp; Advance %
                </h2>

                <div className="form-group">
                  <label htmlFor="cricket-price" className="form-label">
                    Cricket Hourly Price (₹)
                  </label>
                  <input
                    id="cricket-price"
                    type="number"
                    min="100"
                    step="50"
                    className="form-control mono"
                    value={draft.cricketHourly}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, cricketHourly: e.target.value }))
                    }
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="football-price" className="form-label">
                    Football Hourly Price (₹)
                  </label>
                  <input
                    id="football-price"
                    type="number"
                    min="100"
                    step="50"
                    className="form-control mono"
                    value={draft.footballHourly}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, footballHourly: e.target.value }))
                    }
                    required
                  />
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label htmlFor="advance-pct" className="form-label">
                    Advance Payment Percentage (%)
                  </label>
                  <input
                    id="advance-pct"
                    type="number"
                    min="5"
                    max="100"
                    className="form-control mono"
                    value={draft.advancePercentage}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, advancePercentage: e.target.value }))
                    }
                    required
                  />
                  <span className="field-hint">
                    Example advance for 1 hr Cricket:{' '}
                    {formatCurrency(
                      Math.round((Number(draft.cricketHourly || 0) * Number(draft.advancePercentage || 0)) / 100)
                    )}
                  </span>
                </div>
              </section>

              {/* Special Time Period Pricing */}
              <section className="panel-card">
                <h2 className="panel-title">Special Time-Period Pricing</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {draft.specialPeriods.map((period) => (
                    <div
                      key={period.id}
                      style={{
                        background: 'var(--bg-primary)',
                        border: '1px solid var(--border-subtle)',
                        borderRadius: 'var(--radius-md)',
                        padding: '1rem',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          marginBottom: '0.75rem',
                        }}
                      >
                        <strong>{period.name}</strong>
                        <label
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.45rem',
                            fontSize: '0.82rem',
                            cursor: 'pointer',
                            color: period.enabled ? 'var(--accent)' : 'var(--text-muted)',
                          }}
                        >
                          <input
                            type="checkbox"
                            checked={period.enabled}
                            onChange={(e) =>
                              handlePeriodChange(period.id, 'enabled', e.target.checked)
                            }
                          />
                          {period.enabled ? 'Active' : 'Disabled'}
                        </label>
                      </div>

                      <div className="form-grid-2" style={{ gridTemplateColumns: '1fr 1fr 1fr', gap: '0.65rem' }}>
                        <div>
                          <label className="form-label" style={{ fontSize: '0.75rem' }}>
                            Start Hr (0–23)
                          </label>
                          <input
                            type="number"
                            min="0"
                            max="23"
                            className="form-control mono"
                            value={period.startHour}
                            onChange={(e) =>
                              handlePeriodChange(period.id, 'startHour', e.target.value)
                            }
                          />
                        </div>
                        <div>
                          <label className="form-label" style={{ fontSize: '0.75rem' }}>
                            End Hr (0–23)
                          </label>
                          <input
                            type="number"
                            min="0"
                            max="23"
                            className="form-control mono"
                            value={period.endHour}
                            onChange={(e) =>
                              handlePeriodChange(period.id, 'endHour', e.target.value)
                            }
                          />
                        </div>
                        <div>
                          <label className="form-label" style={{ fontSize: '0.75rem' }}>
                            Multiplier (x)
                          </label>
                          <input
                            type="number"
                            min="0.5"
                            max="2.5"
                            step="0.05"
                            className="form-control mono"
                            value={period.multiplier}
                            onChange={(e) =>
                              handlePeriodChange(period.id, 'multiplier', e.target.value)
                            }
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {savedMsg && (
              <div className="slot-feedback-alert success" style={{ marginTop: 0 }} role="status">
                <CheckCircle2 size={18} />
                <span>{savedMsg}</span>
              </div>
            )}

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
              <button type="submit" className="btn btn-primary btn-lg">
                <Save size={18} />
                Save Changes
              </button>
              <button type="button" className="btn btn-secondary btn-lg" onClick={handleReset}>
                <RotateCcw size={18} />
                Reset
              </button>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
}
