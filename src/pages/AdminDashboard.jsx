import React, { useEffect, useMemo, useState } from 'react';
import { Navigate, useSearchParams } from 'react-router-dom';
import {
  Bell,
  CalendarCheck,
  CheckCircle2,
  Clock,
  IndianRupee,
  ListChecks,
  Menu,
  RotateCcw,
  Users,
} from 'lucide-react';
import AdminSidebar from '../components/AdminSidebar';
import BookingTable from '../components/BookingTable';
import ConfirmModal from '../components/ConfirmModal';
import DashboardCard from '../components/DashboardCard';
import NotificationPanel from '../components/NotificationPanel';
import { useTurf } from '../context/TurfContext';
import { TURF_INFO, getTodayISO } from '../data/mockData';
import { formatCurrency } from '../utils/bookingUtils';
import '../styles/dashboard.css';

const TAB_TO_FILTER = {
  overview: 'All',
  all: 'All',
  pending: 'Pending',
  approved: 'Approved',
  rejected: 'Rejected',
};

const TAB_TITLES = {
  overview: 'Owner Dashboard Overview',
  all: 'All Bookings',
  pending: 'Pending Booking Requests',
  approved: 'Approved Bookings',
  rejected: 'Rejected & Cancelled Bookings',
  customers: 'Customer Directory',
  settings: 'Turf Arena Settings',
};

export default function AdminDashboard() {
  const {
    isAdminAuthenticated,
    bookings,
    notifications,
    unreadCount,
    updateBookingStatus,
    markNotificationRead,
    markAllNotificationsRead,
  } = useTurf();

  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') || 'overview';
  const [activeTab, setActiveTab] = useState(initialTab);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);
  const [resetModalOpen, setResetModalOpen] = useState(false);

  useEffect(() => {
    const paramTab = searchParams.get('tab');
    if (paramTab) setActiveTab(paramTab);
  }, [searchParams]);

  const handleSelectTab = (tab) => {
    setActiveTab(tab);
    setSearchParams({ tab });
  };

  const todayISO = getTodayISO();

  const stats = useMemo(() => {
    const total = bookings.length;
    const today = bookings.filter((b) => b.date === todayISO).length;
    const pending = bookings.filter(
      (b) => b.status === 'Pending Confirmation' || b.status === 'Pending'
    ).length;
    const approved = bookings.filter((b) => b.status === 'Approved').length;
    const revenue = bookings
      .filter((b) => b.status === 'Approved')
      .reduce((sum, b) => sum + Number(b.totalAmount || 0), 0);

    return { total, today, pending, approved, revenue };
  }, [bookings, todayISO]);

  const customerDirectory = useMemo(() => {
    const map = new Map();
    bookings.forEach((b) => {
      const key = b.mobile || b.email;
      const existing = map.get(key) || {
        name: b.customerName,
        mobile: b.mobile,
        email: b.email,
        count: 0,
        spent: 0,
        lastSport: b.sport,
      };
      existing.count += 1;
      if (b.status === 'Approved') {
        existing.spent += Number(b.totalAmount || 0);
      }
      map.set(key, existing);
    });
    return Array.from(map.values());
  }, [bookings]);

  if (!isAdminAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  const handleResetDemoData = () => {
    Object.keys(localStorage).forEach((key) => {
      if (key.startsWith('rk_turf_') && key !== 'rk_turf_admin_auth_v1') {
        localStorage.removeItem(key);
      }
    });
    window.location.reload();
  };

  return (
    <div className="admin-shell page-enter">
      <AdminSidebar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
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
                {TAB_TITLES[activeTab] || 'Owner Dashboard'}
              </h1>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                Demo Admin Workspace &bull; Local Browser State
              </span>
            </div>
          </div>

          <div className="admin-topbar-right">
            <button
              type="button"
              className="notif-bell-btn"
              aria-label="Toggle notifications"
              onClick={() => setNotifDropdownOpen((prev) => !prev)}
            >
              <Bell size={19} />
              {unreadCount > 0 && <span className="notif-badge">{unreadCount}</span>}
            </button>

            {notifDropdownOpen && (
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
          {activeTab === 'overview' && (
            <>
              <div className="stats-grid">
                <DashboardCard
                  icon={ListChecks}
                  label="Total Bookings"
                  value={stats.total}
                  subtext="All demo records"
                />
                <DashboardCard
                  icon={CalendarCheck}
                  label="Today's Bookings"
                  value={stats.today}
                  subtext={todayISO}
                />
                <DashboardCard
                  icon={Clock}
                  label="Pending Requests"
                  value={stats.pending}
                  subtext="Awaiting owner review"
                />
                <DashboardCard
                  icon={CheckCircle2}
                  label="Approved Bookings"
                  value={stats.approved}
                  subtext="Confirmed slots"
                />
                <DashboardCard
                  icon={IndianRupee}
                  label="Total Revenue"
                  value={formatCurrency(stats.revenue)}
                  subtext="From approved bookings"
                />
              </div>

              <BookingTable
                bookings={bookings}
                forcedFilter="All"
                onUpdateStatus={updateBookingStatus}
              />

              <NotificationPanel
                notifications={notifications}
                unreadCount={unreadCount}
                onMarkRead={markNotificationRead}
                onMarkAllRead={markAllNotificationsRead}
              />
            </>
          )}

          {['all', 'pending', 'approved', 'rejected'].includes(activeTab) && (
            <BookingTable
              bookings={bookings}
              forcedFilter={TAB_TO_FILTER[activeTab]}
              onUpdateStatus={updateBookingStatus}
            />
          )}

          {activeTab === 'customers' && (
            <section className="panel-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1.25rem' }}>
                <Users size={22} className="text-accent" />
                <h2 className="panel-title" style={{ marginBottom: 0 }}>
                  Customer Details ({customerDirectory.length})
                </h2>
              </div>

              <div className="table-scroll-wrap">
                <table className="admin-table" style={{ minWidth: 680 }}>
                  <thead>
                    <tr>
                      <th>Customer Name</th>
                      <th>Mobile Number</th>
                      <th>Email Address</th>
                      <th>Preferred Sport</th>
                      <th>Bookings</th>
                      <th>Approved Spend</th>
                    </tr>
                  </thead>
                  <tbody>
                    {customerDirectory.map((c) => (
                      <tr key={c.mobile}>
                        <td style={{ fontWeight: 600 }}>{c.name}</td>
                        <td className="mono">{c.mobile}</td>
                        <td>{c.email}</td>
                        <td>{c.lastSport}</td>
                        <td className="mono">{c.count}</td>
                        <td className="mono text-accent">{formatCurrency(c.spent)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {activeTab === 'settings' && (
            <section className="panel-card" style={{ maxWidth: 720 }}>
              <h2 className="panel-title">Arena &amp; Demo Settings</h2>

              <div className="summary-rows">
                <div className="summary-row">
                  <span>Facility Name</span>
                  <strong>{TURF_INFO.brandName}</strong>
                </div>
                <div className="summary-row">
                  <span>Address</span>
                  <strong>{TURF_INFO.address}</strong>
                </div>
                <div className="summary-row">
                  <span>Demo UPI ID</span>
                  <strong className="mono text-accent">{TURF_INFO.upiId}</strong>
                </div>
                <div className="summary-row" style={{ borderBottom: 'none' }}>
                  <span>Backend Integration Status</span>
                  <span className="status-badge status-pending">Frontend Preview Mode</span>
                </div>
              </div>

              <div style={{ marginTop: '1.25rem' }}>
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={() => setResetModalOpen(true)}
                >
                  <RotateCcw size={16} />
                  Reset Demo Bookings &amp; Settings
                </button>
              </div>
            </section>
          )}
        </main>
      </div>

      <ConfirmModal
        isOpen={resetModalOpen}
        title="Reset Demo Data?"
        message="This will restore all sample bookings, blocked slots, notifications, and default pricing in localStorage."
        confirmLabel="Yes, Reset Demo Data"
        variant="danger"
        onConfirm={handleResetDemoData}
        onCancel={() => setResetModalOpen(false)}
      />
    </div>
  );
}
