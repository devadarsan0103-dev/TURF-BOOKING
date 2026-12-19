import React, { useMemo, useState } from 'react';
import {
  Ban,
  Check,
  Eye,
  Search,
  X,
} from 'lucide-react';
import { formatCurrency, formatDurationLabel } from '../utils/bookingUtils';
import ConfirmModal from './ConfirmModal';

function getStatusBadgeClass(status) {
  if (status === 'Approved') return 'status-approved';
  if (status === 'Pending Confirmation' || status === 'Pending') return 'status-pending';
  if (status === 'Cancelled') return 'status-cancelled';
  return 'status-rejected';
}

export default function BookingTable({
  bookings,
  forcedFilter = 'All',
  onUpdateStatus,
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sportFilter, setSportFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [pendingAction, setPendingAction] = useState(null);

  const effectiveStatusFilter = forcedFilter !== 'All' ? forcedFilter : statusFilter;

  const filteredBookings = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return bookings.filter((b) => {
      if (sportFilter !== 'All' && b.sport !== sportFilter) return false;

      if (effectiveStatusFilter === 'Pending') {
        if (b.status !== 'Pending Confirmation' && b.status !== 'Pending') return false;
      } else if (effectiveStatusFilter === 'Approved') {
        if (b.status !== 'Approved') return false;
      } else if (effectiveStatusFilter === 'Rejected') {
        if (b.status !== 'Rejected' && b.status !== 'Cancelled') return false;
      }

      if (!query) return true;
      return (
        b.id.toLowerCase().includes(query) ||
        b.customerName.toLowerCase().includes(query) ||
        b.mobile.toLowerCase().includes(query) ||
        b.sport.toLowerCase().includes(query)
      );
    });
  }, [bookings, searchTerm, sportFilter, effectiveStatusFilter]);

  const requestAction = (booking, nextStatus) => {
    setPendingAction({ booking, nextStatus });
  };

  const confirmAction = () => {
    if (!pendingAction) return;
    onUpdateStatus(pendingAction.booking.id, pendingAction.nextStatus);
    if (selectedBooking && selectedBooking.id === pendingAction.booking.id) {
      setSelectedBooking({ ...selectedBooking, status: pendingAction.nextStatus });
    }
    setPendingAction(null);
  };

  return (
    <section className="panel-card">
      <div className="table-toolbar">
        <div className="table-search-box">
          <Search size={16} />
          <input
            type="text"
            className="form-control"
            placeholder="Search ID, name, mobile, sport..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="Search bookings"
          />
        </div>

        <div className="table-filters">
          <select
            className="form-control"
            style={{ width: 'auto' }}
            value={sportFilter}
            onChange={(e) => setSportFilter(e.target.value)}
            aria-label="Filter by sport"
          >
            <option value="All">All Sports</option>
            <option value="Cricket">Cricket</option>
            <option value="Football">Football</option>
          </select>

          {forcedFilter === 'All' && (
            <select
              className="form-control"
              style={{ width: 'auto' }}
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter by status"
            >
              <option value="All">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected / Cancelled</option>
            </select>
          )}
        </div>
      </div>

      <div className="table-scroll-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Booking ID</th>
              <th>Customer Name</th>
              <th>Mobile Number</th>
              <th>Sport</th>
              <th>Booking Date</th>
              <th>Start Time</th>
              <th>Duration</th>
              <th>Total Amount</th>
              <th>Advance Amount</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredBookings.length === 0 ? (
              <tr>
                <td colSpan="11" style={{ textAlign: 'center', padding: '2.5rem', color: 'var(--text-secondary)' }}>
                  No bookings match your current filter.
                </td>
              </tr>
            ) : (
              filteredBookings.map((b) => (
                <tr key={b.id}>
                  <td className="mono text-accent" style={{ fontWeight: 700 }}>
                    {b.id}
                  </td>
                  <td style={{ fontWeight: 600 }}>{b.customerName}</td>
                  <td className="mono">{b.mobile}</td>
                  <td>{b.sport}</td>
                  <td className="mono">{b.date}</td>
                  <td className="mono">{b.startTime}</td>
                  <td>{formatDurationLabel(b.durationMinutes)}</td>
                  <td className="mono">{formatCurrency(b.totalAmount)}</td>
                  <td className="mono text-accent">{formatCurrency(b.advanceAmount)}</td>
                  <td>
                    <span className={`status-badge ${getStatusBadgeClass(b.status)}`}>
                      {b.status}
                    </span>
                  </td>
                  <td>
                    <div className="table-actions-cell">
                      <button
                        type="button"
                        className="icon-action-btn"
                        title="View Details"
                        aria-label={`View details for ${b.id}`}
                        onClick={() => setSelectedBooking(b)}
                      >
                        <Eye size={15} />
                      </button>

                      {b.status !== 'Approved' && (
                        <button
                          type="button"
                          className="icon-action-btn approve"
                          title="Approve Booking"
                          aria-label={`Approve ${b.id}`}
                          onClick={() => requestAction(b, 'Approved')}
                        >
                          <Check size={15} />
                        </button>
                      )}

                      {b.status !== 'Rejected' && (
                        <button
                          type="button"
                          className="icon-action-btn reject"
                          title="Reject Booking"
                          aria-label={`Reject ${b.id}`}
                          onClick={() => requestAction(b, 'Rejected')}
                        >
                          <X size={15} />
                        </button>
                      )}

                      {b.status !== 'Cancelled' && (
                        <button
                          type="button"
                          className="icon-action-btn reject"
                          title="Cancel Booking"
                          aria-label={`Cancel ${b.id}`}
                          onClick={() => requestAction(b, 'Cancelled')}
                        >
                          <Ban size={14} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* View Details Modal */}
      {selectedBooking && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal-card">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '1.25rem',
              }}
            >
              <div>
                <div className="mono text-accent" style={{ fontSize: '0.85rem', fontWeight: 700 }}>
                  {selectedBooking.id}
                </div>
                <h3 className="display-title" style={{ fontSize: '1.6rem' }}>
                  Booking Details
                </h3>
              </div>
              <button
                type="button"
                className="icon-action-btn"
                onClick={() => setSelectedBooking(null)}
                aria-label="Close details modal"
              >
                <X size={16} />
              </button>
            </div>

            <div className="summary-rows">
              <div className="summary-row">
                <span>Customer Name</span>
                <strong>{selectedBooking.customerName}</strong>
              </div>
              <div className="summary-row">
                <span>Mobile Number</span>
                <strong className="mono">{selectedBooking.mobile}</strong>
              </div>
              <div className="summary-row">
                <span>Email</span>
                <strong>{selectedBooking.email}</strong>
              </div>
              <div className="summary-row">
                <span>Sport</span>
                <strong>{selectedBooking.sport} Turf</strong>
              </div>
              <div className="summary-row">
                <span>Date &amp; Time</span>
                <strong className="mono">
                  {selectedBooking.date} • {selectedBooking.startTime} - {selectedBooking.endTime}
                </strong>
              </div>
              <div className="summary-row">
                <span>Duration</span>
                <strong>{formatDurationLabel(selectedBooking.durationMinutes)}</strong>
              </div>
              <div className="summary-row">
                <span>Total / Advance / Remaining</span>
                <strong className="mono">
                  {formatCurrency(selectedBooking.totalAmount)} /{' '}
                  <span className="text-accent">{formatCurrency(selectedBooking.advanceAmount)}</span>{' '}
                  / {formatCurrency(selectedBooking.remainingAmount)}
                </strong>
              </div>
              <div className="summary-row">
                <span>Transaction Ref</span>
                <strong className="mono">{selectedBooking.transactionRef || 'Not provided'}</strong>
              </div>
              <div className="summary-row" style={{ borderBottom: 'none' }}>
                <span>Current Status</span>
                <span className={`status-badge ${getStatusBadgeClass(selectedBooking.status)}`}>
                  {selectedBooking.status}
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', justifyContent: 'flex-end' }}>
              {selectedBooking.status !== 'Approved' && (
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => requestAction(selectedBooking, 'Approved')}
                >
                  <Check size={15} /> Approve
                </button>
              )}
              {selectedBooking.status !== 'Rejected' && (
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => requestAction(selectedBooking, 'Rejected')}
                >
                  <X size={15} /> Reject
                </button>
              )}
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setSelectedBooking(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Dialog */}
      <ConfirmModal
        isOpen={Boolean(pendingAction)}
        title={`Confirm ${pendingAction?.nextStatus || ''} Action`}
        message={
          pendingAction
            ? `Are you sure you want to mark booking ${pendingAction.booking.id} (${pendingAction.booking.customerName}) as ${pendingAction.nextStatus}?`
            : ''
        }
        confirmLabel={`Yes, Mark ${pendingAction?.nextStatus || ''}`}
        variant={pendingAction?.nextStatus === 'Approved' ? 'primary' : 'danger'}
        onConfirm={confirmAction}
        onCancel={() => setPendingAction(null)}
      />
    </section>
  );
}
