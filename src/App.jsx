import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { trackVisit } from './utils/trackVisit';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Toast from './components/Toast';
import WhatsAppButton from './components/WhatsAppButton';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import AuthCallback from './pages/AuthCallback';
import Orders from './pages/Orders';
import OrderTracking from './pages/OrderTracking';
import SellerDashboard from './pages/SellerDashboard';
import SellerVerification from './pages/SellerVerification';
import ResellerDashboard from './pages/ResellerDashboard';
import ResellerStorefront from './pages/ResellerStorefront';
import AdminGate from './pages/AdminGate';
import Wishlist from './pages/Wishlist';
import Profile from './pages/Profile';
import HelpCenter from './pages/HelpCenter';
import Policies from './pages/Policies';
import ReferEarn from './pages/ReferEarn';
import Compare from './pages/Compare';
import BottomNav from './components/BottomNav';
import CompareBar from './components/CompareBar';
import ChatWidget from './components/ChatWidget';
import NotificationPrompt from './components/NotificationPrompt';
import AppWelcome from './components/AppWelcome';
import SpinWin from './pages/SpinWin';
import Offers from './pages/Offers';
import { useAutoReveal, useRouteFlash } from './utils/motion';
import ErrorBoundary from './components/ErrorBoundary';

// SECRET ADMIN URL — not linked anywhere on the site
// Access at: /comtech-admin-2026
const ADMIN_SECRET_PATH = '/comtech-admin-2026';
const ADMIN_PATHS = [ADMIN_SECRET_PATH, '/admin'];

export default function App() {
  const location = useLocation();
  const isAdminRoute = ADMIN_PATHS.includes(location.pathname);
  useAutoReveal();
  const routeFlash = useRouteFlash(location.pathname);

  useEffect(() => {
    // Don't count the shop owner's own admin visits in customer traffic stats.
    if (!isAdminRoute) trackVisit(location.pathname);
  }, [location.pathname]);

  return (
    <>
      {/* Admin routes get their own dedicated login + dashboard shell — no customer navbar/footer */}
      <div className={`sb-route-bar${routeFlash ? ' on' : ''}`} aria-hidden="true" />
      {!isAdminRoute && <Navbar />}
      <ErrorBoundary key={location.pathname}>
        <div className="sb-page">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/login" element={<Login />} />
          <Route path="/auth/callback" element={<AuthCallback />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/orders/:id" element={<ProtectedRoute><OrderTracking /></ProtectedRoute>} />
          <Route path="/wishlist" element={<ProtectedRoute><Wishlist /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/help" element={<HelpCenter />} />
          <Route path="/privacy-policy" element={<Policies />} />
          <Route path="/privacy" element={<Policies />} />
          <Route path="/terms" element={<Policies />} />
          <Route path="/refund-policy" element={<Policies />} />
          <Route path="/shipping-policy" element={<Policies />} />
          <Route path="/delete-account" element={<Policies />} />
          <Route path="/refer-earn" element={<ProtectedRoute><ReferEarn /></ProtectedRoute>} />
          <Route path="/compare" element={<Compare />} />
          <Route path="/offers" element={<Offers />} />
          <Route path="/spin" element={<ProtectedRoute><SpinWin /></ProtectedRoute>} />
          <Route path="/seller" element={<ProtectedRoute roles={['seller']}><SellerDashboard /></ProtectedRoute>} />
          <Route path="/seller-verification" element={<ProtectedRoute roles={['seller']}><SellerVerification /></ProtectedRoute>} />
          <Route path="/reseller" element={<ProtectedRoute roles={['reseller']}><ResellerDashboard /></ProtectedRoute>} />
          <Route path="/r/:resellerId" element={<ResellerStorefront />} />
          {/* SECRET ADMIN URL — dedicated dark login screen, own dashboard shell */}
          <Route path={ADMIN_SECRET_PATH} element={<AdminGate />} />
          {/* Old /admin still works for backward compat but we won't link it */}
          <Route path="/admin" element={<AdminGate />} />
        </Routes>
        </div>
      </ErrorBoundary>
      {!isAdminRoute && <Toast />}
      {!isAdminRoute && <CompareBar />}
      {!isAdminRoute && <Footer />}
      {!isAdminRoute && <WhatsAppButton />}
      {!isAdminRoute && <ChatWidget />}
      {!isAdminRoute && <NotificationPrompt />}
      {!isAdminRoute && <AppWelcome />}
      {!isAdminRoute && <BottomNav />}
    </>
  );
}
