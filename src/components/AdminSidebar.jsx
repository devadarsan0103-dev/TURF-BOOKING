import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  CalendarClock,
  CheckCircle2,
  Clock,
  IndianRupee,
  LayoutDashboard,
  ListChecks,
  LogOut,
  Settings,
  Users,
  X,
  XCircle,
} from 'lucide-react';
import { useTurf } from '../context/TurfContext';

export default function AdminSidebar({ activeTab, onSelectTab, mobileOpen, onCloseMobile }) {
  const { bookings, logoutAdmin } = useTurf();
  const location = useLocation();
  const navigate = useNavigate();

  const counts = {
    all: bookings.length,
    pending: bookings.filter(
      (b) => b.status === 'Pending Confirmation' || b.status === 'Pending'
    ).length,
    approved: bookings.filter((b) => b.status === 'Approved').length,
    rejected: bookings.filter(
      (b) => b.status === 'Rejected' || b.status === 'Cancelled'
    ).length,
  };

  const handleDashboardTab = (tab) => {
    if (onSelectTab && location.pathname === '/admin/dashboard') {
      onSelectTab(tab);
    } else {
      navigate(`/admin/dashboard?tab=${tab}`);
    }
    onCloseMobile();
  };

  const handleLogout = () => {
    logoutAdmin();
    onCloseMobile();
    navigate('/admin/login');
  };

  const isDash = location.pathname === '/admin/dashboard';

  return (
    <>
      {mobileOpen && (
        <div className="admin-sidebar-backdrop" onClick={onCloseMobile} aria-hidden="true" />
      )}

      <aside className={`admin-sidebar ${mobileOpen ? 'open' : ''}`} aria-label="Admin Navigation">
        <div className="admin-sidebar-header">
          <Link to="/" className="brand-logo" onClick={onCloseMobile}>
            <span className="brand-mark">RK</span>
            <span className="brand-text">
              <span className="brand-name" style={{ fontSize: '1.25rem' }}>
                RK TURF
              </span>
              <span className="brand-sub">Owner Panel</span>
            </span>
          </Link>

          <button
            type="button"
            className="admin-mobile-toggle"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="admin-nav-list">
          <button
            type="button"
            className={`admin-nav-item ${isDash && activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => handleDashboardTab('overview')}
          >
            <span className="admin-nav-item-left">
              <LayoutDashboard size={17} />
              Dashboard
            </span>
          </button>

          <button
            type="button"
            className={`admin-nav-item ${isDash && activeTab === 'all' ? 'active' : ''}`}
            onClick={() => handleDashboardTab('all')}
          >
            <span className="admin-nav-item-left">
              <ListChecks size={17} />
              All Bookings
            </span>
            <span className="nav-count-pill">{counts.all}</span>
          </button>

          <button
            type="button"
            className={`admin-nav-item ${isDash && activeTab === 'pending' ? 'active' : ''}`}
            onClick={() => handleDashboardTab('pending')}
          >
            <span className="admin-nav-item-left">
              <Clock size={17} />
              Pending Bookings
            </span>
            <span className="nav-count-pill">{counts.pending}</span>
          </button>

          <button
            type="button"
            className={`admin-nav-item ${isDash && activeTab === 'approved' ? 'active' : ''}`}
            onClick={() => handleDashboardTab('approved')}
          >
            <span className="admin-nav-item-left">
              <CheckCircle2 size={17} />
              Approved Bookings
            </span>
            <span className="nav-count-pill">{counts.approved}</span>
          </button>

          <button
            type="button"
            className={`admin-nav-item ${isDash && activeTab === 'rejected' ? 'active' : ''}`}
            onClick={() => handleDashboardTab('rejected')}
          >
            <span className="admin-nav-item-left">
              <XCircle size={17} />
              Rejected Bookings
            </span>
            <span className="nav-count-pill">{counts.rejected}</span>
          </button>

          <Link
            to="/admin/slots"
            onClick={onCloseMobile}
            className={`admin-nav-item ${location.pathname === '/admin/slots' ? 'active' : ''}`}
          >
            <span className="admin-nav-item-left">
              <CalendarClock size={17} />
              Slot Management
            </span>
          </Link>

          <Link
            to="/admin/pricing"
            onClick={onCloseMobile}
            className={`admin-nav-item ${location.pathname === '/admin/pricing' ? 'active' : ''}`}
          >
            <span className="admin-nav-item-left">
              <IndianRupee size={17} />
              Pricing Management
            </span>
          </Link>

          <button
            type="button"
            className={`admin-nav-item ${isDash && activeTab === 'customers' ? 'active' : ''}`}
            onClick={() => handleDashboardTab('customers')}
          >
            <span className="admin-nav-item-left">
              <Users size={17} />
              Customer Details
            </span>
          </button>

          <button
            type="button"
            className={`admin-nav-item ${isDash && activeTab === 'settings' ? 'active' : ''}`}
            onClick={() => handleDashboardTab('settings')}
          >
            <span className="admin-nav-item-left">
              <Settings size={17} />
              Settings
            </span>
          </button>
        </nav>

        <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)' }}>
          <button
            type="button"
            className="admin-nav-item"
            style={{ color: '#f87171' }}
            onClick={handleLogout}
          >
            <span className="admin-nav-item-left">
              <LogOut size={17} />
              Logout
            </span>
          </button>
        </div>
      </aside>
    </>
  );
}
