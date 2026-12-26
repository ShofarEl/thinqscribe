import { useEffect, useLayoutEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { initializeAllPixels, trackUserActions } from './config/tracking';
import { buildHome, buildPath, isBuildHost } from './config/site';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import ChangePassword from './pages/ChangePassword';
import VerifyEmail from './pages/VerifyEmail';
import Writers from './pages/Writers';
import Scribes from './pages/Scribes';
import StudentProjects from './pages/StudentProjects';
import About from './pages/About';
import Profile from './pages/Profile';

const pageTitles = {
  '/': 'The Scribe Research — Research with clarity',
  '/about': 'About',
  '/writers': 'Academic Writers',
  '/scribes': 'Academic Writers',
  [buildPath]: 'Build — Student Software Development',
  '/login': 'Sign in',
  '/signup': 'Create an account',
  '/forgot-password': 'Recover your account',
  '/reset-password': 'Reset password',
  '/verify-email': 'Confirm email',
  '/profile/password': 'Change password',
  '/profile': 'My account',
};

function RouteLoading() {
  return <div className="route-loading" role="status">Loading your account…</div>;
}

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) return <RouteLoading />;
  return user ? children : <Navigate to="/login" replace />;
}

function PublicRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) return <RouteLoading />;
  return !user ? children : <Navigate to="/writers" replace />;
}

function LegacyBuildRoute() {
  const { search, hash } = useLocation();
  return <Navigate to={{ pathname: buildHome, search, hash }} replace />;
}

function AppRoutes() {
  const { pathname, hash, key } = useLocation();

  useLayoutEffect(() => {
    if (hash) {
      const destination = document.getElementById(hash.slice(1));
      destination?.focus({ preventScroll: true });
      destination?.scrollIntoView({ behavior: 'instant' });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, hash, key]);

  useEffect(() => {
    const normalizedPath = pathname.replace(/\/$/, '') || '/';
    const pagePath = isBuildHost && normalizedPath === '/' ? buildPath : normalizedPath;
    document.title = pagePath === '/' ? pageTitles['/'] : `${pageTitles[pagePath] || 'Research with clarity'} | The Scribe Research`;
  }, [pathname]);

  return (
    <Routes>
      <Route path="/" element={isBuildHost ? <StudentProjects /> : <LandingPage />} />
      <Route path="/about" element={<About />} />
      <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
      <Route path="/signup" element={<PublicRoute><Signup /></PublicRoute>} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/verify-email" element={<VerifyEmail />} />
      <Route path="/writers" element={<Writers />} />
      <Route path="/scribes" element={<Scribes />} />
      <Route path={buildPath} element={<StudentProjects />} />
      <Route path="/student-projects" element={<LegacyBuildRoute />} />
      <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
      <Route path="/profile/password" element={<ProtectedRoute><ChangePassword /></ProtectedRoute>} />
    </Routes>
  );
}

export default function App() {
  useEffect(() => {
    if (/^\/(?:reset-password|verify-email)\/?$/.test(window.location.pathname)) return;
    initializeAllPixels();
    trackUserActions.landingPageView();
  }, []);

  return (
    <BrowserRouter>
      <AuthProvider>
        <Toaster position="top-right" toastOptions={{ success: { iconTheme: { primary: '#244bff', secondary: '#fff' } } }} />
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
