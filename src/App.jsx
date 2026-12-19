import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import { TurfProvider } from './context/TurfContext';
import AdminDashboard from './pages/AdminDashboard';
import AdminLogin from './pages/AdminLogin';
import Booking from './pages/Booking';
import Home from './pages/Home';
import Payment from './pages/Payment';
import PricingManagement from './pages/PricingManagement';
import SlotManagement from './pages/SlotManagement';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [pathname, hash]);

  return null;
}

function AppShell() {
  const { pathname } = useLocation();
  const isAdminPanel =
    pathname.startsWith('/admin/dashboard') ||
    pathname.startsWith('/admin/slots') ||
    pathname.startsWith('/admin/pricing');

  return (
    <>
      <ScrollToTop />
      {!isAdminPanel && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/slots" element={<SlotManagement />} />
        <Route path="/admin/pricing" element={<PricingManagement />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      {!isAdminPanel && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <TurfProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </TurfProvider>
  );
}
