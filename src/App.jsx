import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import GoogleTranslate from './components/GoogleTranslate'
import ScrollToTop from './components/ScrollToTop'
import SeoHead from './components/SeoHead'
import TradingViewTicker from './components/TradingViewTicker'
import Marketing from './pages/Marketing'
import Login from './pages/Login'
import Register from './pages/Register'
import VerifyEmail from './pages/VerifyEmail'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'
import Dashboard from './pages/Dashboard'
import Analytics from './pages/Analytics'
import Investments from './pages/Investments'
import Transactions from './pages/Transactions'
import Deposit from './pages/Deposit'
import Withdrawal from './pages/Withdrawal'
import Settings from './pages/Settings'
import Affiliate from './pages/Affiliate'
import Plans from './pages/Plans'
import About from './pages/About'
import Services from './pages/Services'
import Partners from './pages/Partners'
import Security from './pages/Security'
import Contact from './pages/Contact'
import Testimonial from './pages/Testimonial'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsOfService from './pages/TermsOfService'
import RiskDisclosure from './pages/RiskDisclosure'
import { useAuth } from './context/AuthContext'
import { initVisitorTracking, trackPageView } from './utils/tracking'
import { Spinner } from './components/ui'

const THEME_KEY = 'elitevestbull-theme';

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  
  if (loading) return <Spinner fullPage />;
  if (!user) return <Navigate to="/login" replace />;
  
  return children;
}

// Dashboard pages that should NOT show the public Navbar/Footer
const DASHBOARD_PATHS = [
  '/dashboard',
  '/analytics',
  '/deposit',
  '/withdrawal',
  '/affiliate',
];

function AppContent({ theme, toggleTheme }) {
  const location = useLocation();
  const isDashboard = DASHBOARD_PATHS.some(p => location.pathname === p || location.pathname.startsWith(p + '/'));
  const isHome = location.pathname === '/';

  useEffect(() => {
    trackPageView(location.pathname);
  }, [location.pathname]);

  return (
    <div className="app-wrapper">
      <ScrollToTop />
      <SeoHead />
      {!isDashboard && (
        <header className={`public-site-header${isHome ? '' : ' public-site-header--inner'}`}>
          <TradingViewTicker theme={theme} />
          <Navbar theme={theme} toggleTheme={toggleTheme} />
        </header>
      )}
      {!isDashboard && <GoogleTranslate className="global-floating-translate" />}
      {!isDashboard && !isHome && <div className="public-header-spacer" aria-hidden="true" />}

      <main className={isDashboard ? '' : 'page-container'}>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Marketing />} />
          <Route path="/plans" element={<Plans />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/security" element={<Security />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/testimonials" element={<Testimonial />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/verify-email" element={<VerifyEmail />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="/risk-disclosure" element={<RiskDisclosure />} />

          {/* Protected Dashboard routes */}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard theme={theme} toggleTheme={toggleTheme} />
            </ProtectedRoute>
          } />

          <Route path="/analytics" element={
            <ProtectedRoute>
              <Analytics theme={theme} toggleTheme={toggleTheme} />
            </ProtectedRoute>
          } />

          <Route path="/dashboard/investments" element={
            <ProtectedRoute>
              <Investments theme={theme} toggleTheme={toggleTheme} />
            </ProtectedRoute>
          } />

          <Route path="/dashboard/transactions" element={
            <ProtectedRoute>
              <Transactions theme={theme} toggleTheme={toggleTheme} />
            </ProtectedRoute>
          } />

          <Route path="/dashboard/settings" element={
            <ProtectedRoute>
              <Settings theme={theme} toggleTheme={toggleTheme} />
            </ProtectedRoute>
          } />

          <Route path="/deposit" element={
            <ProtectedRoute>
              <Deposit theme={theme} toggleTheme={toggleTheme} />
            </ProtectedRoute>
          } />

          <Route path="/withdrawal" element={
            <ProtectedRoute>
              <Withdrawal theme={theme} toggleTheme={toggleTheme} />
            </ProtectedRoute>
          } />

          <Route path="/affiliate" element={
            <ProtectedRoute>
              <Affiliate theme={theme} toggleTheme={toggleTheme} />
            </ProtectedRoute>
          } />

          {/* Legacy dashboard URLs → canonical routes */}
          <Route path="/dashboard/deposit" element={<Navigate to="/deposit" replace />} />
          <Route path="/dashboard/withdraw" element={<Navigate to="/withdrawal" replace />} />
          <Route path="/dashboard/withdrawal" element={<Navigate to="/withdrawal" replace />} />
        </Routes>
      </main>

      {/* Only show Footer on public pages */}
      {!isDashboard && <Footer />}
    </div>
  );
}

function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'light';
    return localStorage.getItem(THEME_KEY) || 'light';
  });

  useEffect(() => {
    return initVisitorTracking();
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return <AppContent theme={theme} toggleTheme={toggleTheme} />;
}

export default App
