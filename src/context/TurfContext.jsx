import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  DEFAULT_PRICING,
  INITIAL_BLOCKED_SLOTS,
  INITIAL_BOOKINGS,
  INITIAL_NOTIFICATIONS,
} from '../data/mockData';
import { generateBookingId } from '../utils/bookingUtils';

const STORAGE_KEYS = {
  bookings: 'rk_turf_bookings_v1',
  pricing: 'rk_turf_pricing_v1',
  blockedSlots: 'rk_turf_blocked_slots_v1',
  notifications: 'rk_turf_notifications_v1',
  adminAuth: 'rk_turf_admin_auth_v1',
  activeDraft: 'rk_turf_booking_draft_v1',
};

const TurfContext = createContext(null);

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function TurfProvider({ children }) {
  const [bookings, setBookings] = useState(() =>
    readStorage(STORAGE_KEYS.bookings, INITIAL_BOOKINGS)
  );
  const [pricing, setPricing] = useState(() =>
    readStorage(STORAGE_KEYS.pricing, DEFAULT_PRICING)
  );
  const [blockedSlots, setBlockedSlots] = useState(() =>
    readStorage(STORAGE_KEYS.blockedSlots, INITIAL_BLOCKED_SLOTS)
  );
  const [notifications, setNotifications] = useState(() =>
    readStorage(STORAGE_KEYS.notifications, INITIAL_NOTIFICATIONS)
  );
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(() =>
    readStorage(STORAGE_KEYS.adminAuth, false)
  );
  const [latestBookingDraft, setLatestBookingDraft] = useState(() =>
    readStorage(STORAGE_KEYS.activeDraft, null)
  );

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.bookings, JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.pricing, JSON.stringify(pricing));
  }, [pricing]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.blockedSlots, JSON.stringify(blockedSlots));
  }, [blockedSlots]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.notifications, JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.adminAuth, JSON.stringify(isAdminAuthenticated));
  }, [isAdminAuthenticated]);

  useEffect(() => {
    if (latestBookingDraft) {
      localStorage.setItem(STORAGE_KEYS.activeDraft, JSON.stringify(latestBookingDraft));
    }
  }, [latestBookingDraft]);

  const pushNotification = ({ type, title, message }) => {
    const item = {
      id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      type,
      title,
      message,
      timestamp: new Date().toISOString(),
      read: false,
    };
    setNotifications((prev) => [item, ...prev].slice(0, 30));
  };

  const addBooking = (bookingInput) => {
    const id = generateBookingId(bookings);
    const newBooking = {
      ...bookingInput,
      id,
      status: 'Pending Confirmation',
      createdAt: new Date().toISOString(),
    };

    setBookings((prev) => [newBooking, ...prev]);
    setLatestBookingDraft(newBooking);

    pushNotification({
      type: 'new',
      title: 'New booking received',
      message: `${newBooking.customerName} requested ${newBooking.sport} Turf on ${newBooking.date} at ${newBooking.startTime}.`,
    });
    pushNotification({
      type: 'pending',
      title: 'Payment pending',
      message: `Advance payment ₹${newBooking.advanceAmount} (Ref: ${newBooking.transactionRef || 'Pending'}) awaiting review for ${id}.`,
    });

    return newBooking;
  };

  const updateBookingStatus = (bookingId, nextStatus) => {
    const target = bookings.find((b) => b.id === bookingId);
    if (!target) return;

    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: nextStatus } : b))
    );

    const typeMap = {
      Approved: { type: 'approved', title: 'Booking approved' },
      Rejected: { type: 'rejected', title: 'Booking rejected' },
      Cancelled: { type: 'cancelled', title: 'Booking cancelled' },
    };

    const meta = typeMap[nextStatus] || { type: 'pending', title: 'Booking updated' };
    pushNotification({
      type: meta.type,
      title: meta.title,
      message: `${bookingId} (${target.customerName} • ${target.sport}) marked as ${nextStatus}.`,
    });
  };

  const toggleBlockSlot = (date, sport, hour) => {
    const key = `${date}|${sport}|${hour}`;
    setBlockedSlots((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    );
  };

  const updatePricing = (newPricing) => {
    setPricing(newPricing);
  };

  const resetPricing = () => {
    setPricing(DEFAULT_PRICING);
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const markNotificationRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const loginAdmin = (username, password) => {
    if (username.trim() === 'admin' && password.trim() === 'rkturf2026') {
      setIsAdminAuthenticated(true);
      return { ok: true };
    }
    return {
      ok: false,
      error: 'Invalid credentials. Use demo username "admin" and password "rkturf2026".',
    };
  };

  const logoutAdmin = () => {
    setIsAdminAuthenticated(false);
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <TurfContext.Provider
      value={{
        bookings,
        pricing,
        blockedSlots,
        notifications,
        unreadCount,
        isAdminAuthenticated,
        latestBookingDraft,
        setLatestBookingDraft,
        addBooking,
        updateBookingStatus,
        toggleBlockSlot,
        updatePricing,
        resetPricing,
        markAllNotificationsRead,
        markNotificationRead,
        loginAdmin,
        logoutAdmin,
      }}
    >
      {children}
    </TurfContext.Provider>
  );
}

export function useTurf() {
  const ctx = useContext(TurfContext);
  if (!ctx) throw new Error('useTurf must be used within a TurfProvider');
  return ctx;
}
