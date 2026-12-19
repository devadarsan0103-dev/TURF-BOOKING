import React from 'react';
import {
  Ban,
  Bell,
  CheckCheck,
  CheckCircle2,
  Clock,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { formatRelativeTime } from '../utils/bookingUtils';

function getNotificationIcon(type) {
  switch (type) {
    case 'new':
      return <Sparkles size={16} className="text-accent" />;
    case 'approved':
      return <CheckCircle2 size={16} style={{ color: 'var(--status-available)' }} />;
    case 'rejected':
      return <XCircle size={16} style={{ color: 'var(--status-booked)' }} />;
    case 'cancelled':
      return <Ban size={16} style={{ color: 'var(--status-booked)' }} />;
    default:
      return <Clock size={16} style={{ color: 'var(--status-pending)' }} />;
  }
}

export default function NotificationPanel({
  notifications,
  unreadCount,
  onMarkRead,
  onMarkAllRead,
  compact = false,
}) {
  return (
    <section className={compact ? 'notif-dropdown' : 'notif-panel'} aria-label="Notifications">
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
          marginBottom: '1rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
          <Bell size={18} className="text-accent" />
          <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>
            Notifications {unreadCount > 0 ? `(${unreadCount})` : ''}
          </h3>
        </div>

        {unreadCount > 0 && (
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            style={{ padding: '0.32rem 0.65rem', fontSize: '0.75rem' }}
            onClick={onMarkAllRead}
          >
            <CheckCheck size={14} />
            Mark all read
          </button>
        )}
      </div>

      <div className="notif-list">
        {notifications.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onMarkRead(item.id)}
            className={`notif-item ${!item.read ? 'unread' : ''}`}
            style={{ textAlign: 'left', width: '100%' }}
          >
            <div style={{ marginTop: 2, flexShrink: 0 }}>{getNotificationIcon(item.type)}</div>
            <div style={{ flex: 1 }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                  marginBottom: '0.18rem',
                }}
              >
                <strong style={{ fontSize: '0.86rem', color: 'var(--text-primary)' }}>
                  {item.title}
                </strong>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  {formatRelativeTime(item.timestamp)}
                </span>
              </div>
              <p style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                {item.message}
              </p>
            </div>
          </button>
        ))}
      </div>

      <p
        style={{
          marginTop: '0.85rem',
          fontSize: '0.74rem',
          color: 'var(--text-muted)',
        }}
      >
        Frontend preview alerts — WhatsApp &amp; Email dispatch will connect via backend later.
      </p>
    </section>
  );
}
