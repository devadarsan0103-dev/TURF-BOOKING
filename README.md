# RK TURF — Online Sports Turf Booking Platform (Frontend)

A modern, responsive React + Vite frontend web application for **RK TURF**, a 24/7 Cricket and Football artificial turf facility. Built with a dark stadium aesthetic (`#080D0A`, `#101A13`, `#B7F34B`), interactive slot availability, live pricing calculation, advance UPI payment preview, and a full owner admin dashboard.

> **Note:** This repository currently implements the **frontend only** using React state, sample data, and browser `localStorage`. No backend API, database, live payment gateway, or WhatsApp/Email dispatch is connected yet.

---

## Key Features

### Customer Experience
- **Home Page (`/`)**: Hero arena banner (`OPEN 24/7`), About RK Turf, Cricket & Football facility cards, Why Choose RK Turf highlights, interactive Gallery lightbox, and Contact/Location section with WhatsApp quick link.
- **Online Slot Booking (`/booking`)**:
  - 24/7 hourly slot availability grid (`Available`, `Booked`, `Pending`, `Unavailable`) synced with sport and date selectors.
  - Booking form with past-date prevention, 24-hour time selection, preset & custom durations (`30 mins` to `480 mins`), and overlap conflict checks.
  - Live Booking Summary card with automatic end-time calculation and dynamic rate-tier pricing.
  - Booking confirmation modal assigning `Pending Confirmation` status.
- **Payment Summary (`/payment`)**: Customer & slot summary, advance/remaining breakdown, UPI ID copy action, QR placeholder, and Transaction Reference (UTR) input.

### Owner Admin Panel
- **Admin Login (`/admin/login`)**: Demo authentication (`admin` / `rkturf2026`) with one-click demo credential fill.
- **Admin Dashboard (`/admin/dashboard`)**: Overview KPI cards (Total Bookings, Today's Bookings, Pending Requests, Approved Bookings, Total Revenue), searchable/filterable booking table with View Details, Approve, Reject, and Cancel actions, Customer Directory, Arena Settings, and Notification Panel.
- **Slot Management (`/admin/slots`)**: 7-day calendar strip and daily 24-hour slot grid to block/unblock hours for maintenance or private events.
- **Pricing Management (`/admin/pricing`)**: Configure Cricket/Football hourly base rates, advance payment percentage, and special time-period multipliers (`Morning Saver`, `Prime Floodlight`, `Midnight Owl`).

---

## Tech Stack

- **Framework**: React 18 + Vite 6
- **Routing**: React Router DOM v6
- **Icons**: Lucide React
- **Styling**: Modular CSS3 (`global.css`, `navbar.css`, `home.css`, `booking.css`, `dashboard.css`)
- **State Persistence**: React Context API + `localStorage`

---

## Project Structure

```text
rk-turf/
├── index.html
├── package.json
├── vite.config.js
├── .gitignore
├── README.md
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── assets/
    │   └── images/
    │       ├── cricket-turf.jpg
    │       ├── football-turf.jpg
    │       ├── gallery-1.jpg
    │       ├── gallery-2.jpg
    │       ├── gallery-3.jpg
    │       ├── hero-turf.jpg
    │       └── rk-turf-logo.png
    ├── components/
    │   ├── AdminSidebar.jsx
    │   ├── BookingForm.jsx
    │   ├── BookingSummary.jsx
    │   ├── BookingTable.jsx
    │   ├── BrandLogo.jsx
    │   ├── ConfirmModal.jsx
    │   ├── DashboardCard.jsx
    │   ├── FacilityCard.jsx
    │   ├── Footer.jsx
    │   ├── Hero.jsx
    │   ├── Navbar.jsx
    │   ├── NotificationPanel.jsx
    │   ├── PaymentSummary.jsx
    │   └── SlotGrid.jsx
    ├── context/
    │   └── TurfContext.jsx
    ├── data/
    │   └── mockData.js
    ├── pages/
    │   ├── AdminDashboard.jsx
    │   ├── AdminLogin.jsx
    │   ├── Booking.jsx
    │   ├── Home.jsx
    │   ├── Payment.jsx
    │   ├── PricingManagement.jsx
    │   └── SlotManagement.jsx
    ├── styles/
    │   ├── booking.css
    │   ├── dashboard.css
    │   ├── global.css
    │   ├── home.css
    │   └── navbar.css
    └── utils/
        └── bookingUtils.js
```

---

## Getting Started

### Prerequisites
- Node.js (v18+ or LTS recommended)
- npm

### Installation & Local Development

```bash
# 1. Clone the repository
git clone https://github.com/devadarsan0103-dev/TURF-BOOKING.git
cd TURF-BOOKING

# 2. Install dependencies
npm install

# 3. Start the Vite development server
npm run dev
```

### Build for Production

```bash
npm run build
npm run preview
```

---

## Demo Credentials & Sample Data

- **Admin Login URL**: `/admin/login`
- **Demo Username**: `admin`
- **Demo Password**: `rkturf2026`
- **Demo UPI ID**: `rkturf.arena@okaxis`

All bookings, blocked slots, notifications, and custom pricing changes persist locally in `localStorage`. You can reset all demo data from **Admin Dashboard -> Settings -> Reset Demo Bookings & Settings**.

---

## Future Backend Integration Roadmap

- **FastAPI** REST endpoints for bookings, availability checks, and admin actions
- **Supabase** PostgreSQL database + authentication
- **Payment Gateway** (Razorpay / UPI intent verification)
- **Automated Notifications** via WhatsApp Business API & Email
