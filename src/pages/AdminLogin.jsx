import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, KeyRound, Lock, ShieldCheck, User } from 'lucide-react';
import { useTurf } from '../context/TurfContext';
import '../styles/dashboard.css';

export default function AdminLogin() {
  const { isAdminAuthenticated, loginAdmin } = useTurf();
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isAdminAuthenticated) {
      navigate('/admin/dashboard', { replace: true });
    }
  }, [isAdminAuthenticated, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = loginAdmin(username, password);
    if (res.ok) {
      navigate('/admin/dashboard');
    } else {
      setError(res.error);
    }
  };

  const fillDemo = () => {
    setUsername('admin');
    setPassword('rkturf2026');
    setError('');
  };

  return (
    <div className="admin-login-page page-enter">
      <div className="admin-login-card">
        <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
          <div style={{ display: 'inline-flex', marginBottom: '1rem' }}>
            <span className="brand-logo">
              <span className="brand-mark">RK</span>
              <span className="brand-text" style={{ textAlign: 'left' }}>
                <span className="brand-name">RK TURF</span>
                <span className="brand-sub">Owner Portal</span>
              </span>
            </span>
          </div>
          <h1 className="display-title" style={{ fontSize: '2rem', marginBottom: '0.35rem' }}>
            Admin Sign In
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Manage turf bookings, 24/7 slots, and dynamic pricing.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="admin-username" className="form-label">
              Username
            </label>
            <div style={{ position: 'relative' }}>
              <User
                size={16}
                style={{
                  position: 'absolute',
                  left: '0.9rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)',
                }}
              />
              <input
                id="admin-username"
                type="text"
                className="form-control"
                style={{ paddingLeft: '2.5rem' }}
                placeholder="Enter admin username"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  setError('');
                }}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="admin-password" className="form-label">
              Password
            </label>
            <div style={{ position: 'relative' }}>
              <Lock
                size={16}
                style={{
                  position: 'absolute',
                  left: '0.9rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)',
                }}
              />
              <input
                id="admin-password"
                type="password"
                className="form-control"
                style={{ paddingLeft: '2.5rem' }}
                placeholder="Enter password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError('');
                }}
                required
              />
            </div>
          </div>

          {error && (
            <div className="slot-feedback-alert error" style={{ marginTop: 0, marginBottom: '1rem' }}>
              <span>{error}</span>
            </div>
          )}

          <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
            <ShieldCheck size={18} />
            Login to Dashboard
          </button>
        </form>

        <div
          className="demo-banner"
          style={{
            marginTop: '1.25rem',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: '0.6rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 600 }}>
            <KeyRound size={15} />
            Demo Admin Access
          </div>
          <div style={{ fontSize: '0.82rem' }}>
            Username: <code className="mono">admin</code> &bull; Password:{' '}
            <code className="mono">rkturf2026</code>
          </div>
          <button type="button" className="btn btn-secondary btn-sm" onClick={fillDemo}>
            Fill Demo Credentials
          </button>
        </div>

        <div style={{ textAlign: 'center', marginTop: '1.25rem' }}>
          <Link to="/" className="nav-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
            <ArrowLeft size={15} />
            Back to RK Turf Home
          </Link>
        </div>
      </div>
    </div>
  );
}
