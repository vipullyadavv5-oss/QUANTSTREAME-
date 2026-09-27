// ============================================================
// ROOT APPLICATION ROUTER & STATE CONTAINER
// Programming Concept: React State Management, Hooks (useState, useEffect), Client-Side Routing, 
//                      Event Handling, Conditional Rendering (Switch Dispatcher), Component Modularity
//
// WHAT THIS FILE DOES:
// - Serves as the central client-side routing manager for the QuantStream terminal.
// - Manages the `currentPath` state variable across all 11 application screens.
// - Synchronizes active routes with browser URL hash (`#/...`) for persistent navigation.
// - Dynamically dispatches and renders page components based on active path state.
// ============================================================

// Modular Programming: Ingesting React core hooks and page component views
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
 * Reusable React Functional Component: App
 * Concept: Component-Based Architecture & State Encapsulation
 */
export default function App() {
  // State Management: Stores and updates the active application route string using React's useState hook.
  // Lazy State Initialization: Passes a callback function to useState to parse window location hash once on initial load.
  const [currentPath, setCurrentPath] = useState(() => {
    // DOM Interaction & String Parsing: Reads URL hash and removes standard '#/' prefix
    const hash = window.location.hash.replace('#/', '');
    return hash || 'landing'; // Short-circuit evaluation: defaults to 'landing' if hash is empty
  });

  // Hooks & Side Effects (useEffect): 
  // Synchronizes internal React state (`currentPath`) with external DOM browser window history (`window.location.hash`).
  // Dependency Array `[currentPath]`: Re-executes the effect callback whenever `currentPath` state changes.
  useEffect(() => {
    window.location.hash = `#/${currentPath}`;
  }, [currentPath]);

  // Event Handling Callback Function:
  // Updates route state and resets viewport scroll position to top using smooth scrolling DOM API.
  const handleNavigate = (path) => {
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Route Dispatcher Function (Conditional Logic):
  // Concept: Control Flow Scoping & Dynamic View Rendering via switch statement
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
        // Fallback Route: Renders LandingPage if path does not match known cases
        return <LandingPage onNavigate={handleNavigate} />;
    }
  };

  // JSX Layout Rendering: Wraps active page component inside root container
  return (
    <div className="min-h-screen bg-background text-on-surface font-sans antialiased selection:bg-primary-fixed selection:text-on-primary-fixed">
      {renderCurrentPage()}
    </div>
  );
}

