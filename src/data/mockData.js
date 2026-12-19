export const DURATION_OPTIONS = [
  { label: '30 minutes', value: 30 },
  { label: '1 hour', value: 60 },
  { label: '1 hour 30 minutes', value: 90 },
  { label: '2 hours', value: 120 },
  { label: '3 hours', value: 180 },
  { label: '4 hours', value: 240 },
  { label: 'Custom duration', value: 'custom' },
];

export const DEFAULT_PRICING = {
  cricketHourly: 1200,
  footballHourly: 1500,
  advancePercentage: 30,
  specialPeriods: [
    {
      id: 'morning-saver',
      name: 'Morning Saver',
      startHour: 6,
      endHour: 11,
      multiplier: 0.85,
      label: '06:00 - 11:00 (15% Off)',
      enabled: true,
    },
    {
      id: 'peak-evening',
      name: 'Prime Floodlight',
      startHour: 18,
      endHour: 23,
      multiplier: 1.2,
      label: '18:00 - 23:00 (+20% Peak)',
      enabled: true,
    },
    {
      id: 'midnight-owl',
      name: 'Midnight Owl',
      startHour: 0,
      endHour: 5,
      multiplier: 0.9,
      label: '00:00 - 05:00 (10% Off)',
      enabled: true,
    },
  ],
};

export const TURF_INFO = {
  brandName: 'RK TURF',
  tagline: 'YOUR GAME. YOUR TURF.',
  address: 'Plot 42, Sports Arena Road, Near Central Stadium Gate, Metro Pillar 118',
  phone: '+91 98765 43210',
  whatsappNumber: '919876543210',
  email: 'bookings@rkturf.demo',
  upiId: 'rkturf.arena@okaxis',
  upiName: 'RK TURF SPORTS ARENA (DEMO)',
};

export function getTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getOffsetDateISO(daysOffset) {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export const INITIAL_BOOKINGS = [
  {
    id: 'RKT-2041',
    customerName: 'Aarav Sharma',
    mobile: '9820411223',
    email: 'aarav.sharma@example.com',
    sport: 'Cricket',
    date: getTodayISO(),
    startTime: '07:00',
    durationMinutes: 90,
    endTime: '08:30',
    totalAmount: 1530,
    advanceAmount: 459,
    remainingAmount: 1071,
    transactionRef: 'UPI409812345611',
    status: 'Approved',
    createdAt: new Date(Date.now() - 86400000 * 1.2).toISOString(),
  },
  {
    id: 'RKT-2042',
    customerName: 'Rohan Deshmukh',
    mobile: '9811223344',
    email: 'rohan.d@example.com',
    sport: 'Football',
    date: getTodayISO(),
    startTime: '18:00',
    durationMinutes: 60,
    endTime: '19:00',
    totalAmount: 1800,
    advanceAmount: 540,
    remainingAmount: 1260,
    transactionRef: 'UPI409812345689',
    status: 'Approved',
    createdAt: new Date(Date.now() - 3600000 * 14).toISOString(),
  },
  {
    id: 'RKT-2043',
    customerName: 'Vikram Nair',
    mobile: '9765432109',
    email: 'vikram.nair@example.com',
    sport: 'Cricket',
    date: getTodayISO(),
    startTime: '19:00',
    durationMinutes: 120,
    endTime: '21:00',
    totalAmount: 2880,
    advanceAmount: 864,
    remainingAmount: 2016,
    transactionRef: 'UPI409812349901',
    status: 'Pending Confirmation',
    createdAt: new Date(Date.now() - 3600000 * 3).toISOString(),
  },
  {
    id: 'RKT-2044',
    customerName: 'Kabir Mehta',
    mobile: '9988776655',
    email: 'kabir.m@example.com',
    sport: 'Football',
    date: getTodayISO(),
    startTime: '20:00',
    durationMinutes: 90,
    endTime: '21:30',
    totalAmount: 2700,
    advanceAmount: 810,
    remainingAmount: 1890,
    transactionRef: 'UPI409812350012',
    status: 'Pending Confirmation',
    createdAt: new Date(Date.now() - 3600000 * 1.5).toISOString(),
  },
  {
    id: 'RKT-2045',
    customerName: 'Siddharth Rao',
    mobile: '9123456780',
    email: 'siddharth.rao@example.com',
    sport: 'Cricket',
    date: getOffsetDateISO(1),
    startTime: '17:00',
    durationMinutes: 120,
    endTime: '19:00',
    totalAmount: 2640,
    advanceAmount: 792,
    remainingAmount: 1848,
    transactionRef: 'UPI409812351188',
    status: 'Approved',
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
  },
  {
    id: 'RKT-2046',
    customerName: 'Nikhil Verma',
    mobile: '9001122334',
    email: 'nikhil.v@example.com',
    sport: 'Football',
    date: getOffsetDateISO(1),
    startTime: '21:00',
    durationMinutes: 60,
    endTime: '22:00',
    totalAmount: 1800,
    advanceAmount: 540,
    remainingAmount: 1260,
    transactionRef: 'UPI409812352211',
    status: 'Rejected',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: 'RKT-2047',
    customerName: 'Arjun Kulkarni',
    mobile: '9887766554',
    email: 'arjun.k@example.com',
    sport: 'Cricket',
    date: getTodayISO(),
    startTime: '22:00',
    durationMinutes: 60,
    endTime: '23:00',
    totalAmount: 1440,
    advanceAmount: 432,
    remainingAmount: 1008,
    transactionRef: 'UPI409812353009',
    status: 'Approved',
    createdAt: new Date(Date.now() - 3600000 * 8).toISOString(),
  },
  {
    id: 'RKT-2048',
    customerName: 'Dev Patel',
    mobile: '9845012345',
    email: 'dev.patel@example.com',
    sport: 'Football',
    date: getOffsetDateISO(2),
    startTime: '06:00',
    durationMinutes: 120,
    endTime: '08:00',
    totalAmount: 2550,
    advanceAmount: 765,
    remainingAmount: 1785,
    transactionRef: 'UPI409812354900',
    status: 'Pending Confirmation',
    createdAt: new Date(Date.now() - 1800000).toISOString(),
  },
];

// Key format: `${date}|${sport}|${hour}` (e.g. "2026-12-19|Cricket|14")
export const INITIAL_BLOCKED_SLOTS = [
  `${getTodayISO()}|Cricket|13`,
  `${getTodayISO()}|Football|14`,
  `${getOffsetDateISO(1)}|Cricket|12`,
];

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif-1',
    type: 'new',
    title: 'New booking received',
    message: 'Kabir Mehta requested Football Turf (20:00 - 21:30) today.',
    timestamp: new Date(Date.now() - 1800000).toISOString(),
    read: false,
  },
  {
    id: 'notif-2',
    type: 'pending',
    title: 'Payment pending verification',
    message: 'Booking RKT-2043 (Vikram Nair) awaits UPI reference check.',
    timestamp: new Date(Date.now() - 3600000 * 2).toISOString(),
    read: false,
  },
  {
    id: 'notif-3',
    type: 'approved',
    title: 'Booking approved',
    message: 'RKT-2042 for Rohan Deshmukh confirmed for 18:00 today.',
    timestamp: new Date(Date.now() - 3600000 * 6).toISOString(),
    read: true,
  },
  {
    id: 'notif-4',
    type: 'rejected',
    title: 'Booking rejected',
    message: 'RKT-2046 was marked rejected due to invalid UPI reference.',
    timestamp: new Date(Date.now() - 86400000).toISOString(),
    read: true,
  },
];
