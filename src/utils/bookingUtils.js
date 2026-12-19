export function timeToMinutes(timeStr) {
  if (!timeStr || !timeStr.includes(':')) return 0;
  const [hh, mm] = timeStr.split(':').map(Number);
  return hh * 60 + mm;
}

export function minutesToTime(totalMinutes) {
  const normalized = ((totalMinutes % 1440) + 1440) % 1440;
  const hh = String(Math.floor(normalized / 60)).padStart(2, '0');
  const mm = String(normalized % 60).padStart(2, '0');
  return `${hh}:${mm}`;
}

export function formatEndTimeDisplay(startTime, durationMinutes) {
  const startMin = timeToMinutes(startTime);
  const endMin = startMin + Number(durationMinutes || 0);
  const crossesMidnight = endMin >= 1440;
  const formatted = minutesToTime(endMin);
  return crossesMidnight && endMin > 1440 ? `${formatted} (+1d)` : formatted;
}

export function formatDurationLabel(minutes) {
  const mins = Number(minutes || 0);
  if (mins <= 0) return '0 mins';
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h === 0) return `${m} minutes`;
  if (m === 0) return h === 1 ? '1 hour' : `${h} hours`;
  return `${h} hr${h > 1 ? 's' : ''} ${m} mins`;
}

export function formatTime12h(timeStr) {
  if (!timeStr) return '';
  const [hh, mm] = timeStr.split(':').map(Number);
  const period = hh >= 12 ? 'PM' : 'AM';
  const hour12 = hh % 12 === 0 ? 12 : hh % 12;
  return `${hour12}:${String(mm).padStart(2, '0')} ${period}`;
}

export function formatCurrency(amount) {
  return `₹${Number(amount || 0).toLocaleString('en-IN')}`;
}

/**
 * Computes pricing for a booking by applying hourly base rate and
 * active special time-period multipliers across 30-min increments.
 */
export function calculateBookingPrice(sport, startTime, durationMinutes, pricing) {
  const baseRate =
    sport === 'Football' ? Number(pricing.footballHourly) : Number(pricing.cricketHourly);
  const mins = Math.max(0, Number(durationMinutes || 0));
  if (mins === 0) {
    return { totalAmount: 0, advanceAmount: 0, remainingAmount: 0, appliedPeriod: 'Standard' };
  }

  const startMin = timeToMinutes(startTime);
  const step = 15;
  let total = 0;
  const appliedSet = new Set();

  for (let offset = 0; offset < mins; offset += step) {
    const sliceMins = Math.min(step, mins - offset);
    const currentHour = Math.floor(((startMin + offset) % 1440) / 60);
    let multiplier = 1;

    for (const period of pricing.specialPeriods || []) {
      if (!period.enabled) continue;
      if (currentHour >= period.startHour && currentHour <= period.endHour) {
        multiplier = Number(period.multiplier);
        appliedSet.add(period.name);
        break;
      }
    }

    total += (baseRate / 60) * sliceMins * multiplier;
  }

  const totalAmount = Math.round(total);
  const advancePct = Number(pricing.advancePercentage || 30);
  const advanceAmount = Math.round((totalAmount * advancePct) / 100);
  const remainingAmount = Math.max(0, totalAmount - advanceAmount);

  return {
    totalAmount,
    advanceAmount,
    remainingAmount,
    appliedPeriod: appliedSet.size > 0 ? Array.from(appliedSet).join(', ') : 'Standard Rate',
  };
}

/**
 * Determines the status of an hourly slot (0..23) for a given date & sport.
 * Returns: 'Available' | 'Booked' | 'Pending' | 'Unavailable'
 */
export function getHourSlotStatus({ date, sport, hour, bookings, blockedSlots }) {
  const blockKey = `${date}|${sport}|${hour}`;
  if (blockedSlots.includes(blockKey)) {
    return { status: 'Unavailable', booking: null };
  }

  const slotStart = hour * 60;
  const slotEnd = (hour + 1) * 60;

  let matchedPending = null;

  for (const b of bookings) {
    if (b.date !== date || b.sport !== sport) continue;
    if (b.status === 'Rejected' || b.status === 'Cancelled') continue;

    const bStart = timeToMinutes(b.startTime);
    const bEnd = bStart + Number(b.durationMinutes || 60);

    // Check overlap with [slotStart, slotEnd)
    const overlaps = bStart < slotEnd && bEnd > slotStart;
    if (overlaps) {
      if (b.status === 'Approved') {
        return { status: 'Booked', booking: b };
      }
      if (b.status === 'Pending Confirmation' || b.status === 'Pending') {
        matchedPending = b;
      }
    }
  }

  if (matchedPending) {
    return { status: 'Pending', booking: matchedPending };
  }

  return { status: 'Available', booking: null };
}

export function generateBookingId(existingBookings) {
  const maxNum = existingBookings.reduce((acc, b) => {
    const match = String(b.id).match(/RKT-(\d+)/);
    return match ? Math.max(acc, Number(match[1])) : acc;
  }, 2048);
  return `RKT-${maxNum + 1}`;
}

export function formatRelativeTime(isoString) {
  const diffMs = Date.now() - new Date(isoString).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}
