import React, { useState, useEffect } from 'react';
import LandingPage from './pages/Landing/LandingPage';
import LoginPage from './pages/Login/LoginPage';
import SignupPage from './pages/Signup/SignupPage';
import ForgotPasswordPage from './pages/ForgotPassword/ForgotPasswordPage';
import DashboardPage from './pages/Dashboard/DashboardPage';
import MarketsPage from './pages/Markets/MarketsPage';
import AnalysisPage from './pages/Analysis/AnalysisPage';
import WatchlistPage from './pages/Watchlist/WatchlistPage';
import AlertsPage from './pages/Alerts/AlertsPage';
import SettingsPage from './pages/Settings/SettingsPage';
import ProfilePage from './pages/Profile/ProfilePage';

/**
 * Root Application Router & State Container Component
 * 
 * PURPOSE FOR FACULTY / INSTRUCTORS:
 * - Serves as the central client-side routing manager for the QuantStream terminal.
 * - Seamlessly connects and renders all 11 required Stitch UI screens:
 *   1. Landing Page ('landing' or '/')
 *   2. Login ('login')
 *   3. Sign Up ('signup')
 *   4. Forgot Password ('forgot-password')
 *   5. Dashboard ('dashboard')
 *   6. Markets Directory ('markets')
 *   7. Technical Analysis ('analysis')
 *   8. Watchlist Tracker ('watchlist')
 *   9. Smart Alerts ('alerts')
 *   10. Settings ('settings')
 *   11. Profile ('profile')
 */
export default function App() {
  const [currentPath, setCurrentPath] = useState(() => {
    // Check window location hash on initial load
    const hash = window.location.hash.replace('#/', '');
    return hash || 'landing';
  });

  // Keep hash synchronized with active route
  useEffect(() => {
    window.location.hash = `#/${currentPath}`;
  }, [currentPath]);

  const handleNavigate = (path) => {
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Route Dispatcher Table
  const renderCurrentPage = () => {
    switch (currentPath) {
      case 'landing':
        return <LandingPage onNavigate={handleNavigate} />;
      case 'login':
        return <LoginPage onNavigate={handleNavigate} />;
      case 'signup':
        return <SignupPage onNavigate={handleNavigate} />;
      case 'forgot-password':
        return <ForgotPasswordPage onNavigate={handleNavigate} />;
      case 'dashboard':
        return <DashboardPage currentPath="dashboard" onNavigate={handleNavigate} />;
      case 'markets':
        return <MarketsPage currentPath="markets" onNavigate={handleNavigate} />;
      case 'analysis':
        return <AnalysisPage currentPath="analysis" onNavigate={handleNavigate} />;
      case 'watchlist':
        return <WatchlistPage currentPath="watchlist" onNavigate={handleNavigate} />;
      case 'alerts':
        return <AlertsPage currentPath="alerts" onNavigate={handleNavigate} />;
      case 'settings':
        return <SettingsPage currentPath="settings" onNavigate={handleNavigate} />;
      case 'profile':
        return <ProfilePage currentPath="profile" onNavigate={handleNavigate} />;
      default:
        return <LandingPage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-on-surface font-sans antialiased selection:bg-primary-fixed selection:text-on-primary-fixed">
      {renderCurrentPage()}
    </div>
  );
}
