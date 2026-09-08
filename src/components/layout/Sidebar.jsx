import React from 'react';

/**
 * Reusable Tactical Sidebar Navigation Component
 * 
 * PURPOSE FOR FACULTY / INSTRUCTORS:
 * - Provides consistent left-rail navigation across all 11 platform pages.
 * - Handles active link highlighting and route dispatching.
 * - Contains System taxonomy links (Settings, Profile, Logout).
 */
export default function Sidebar({ currentPath, onNavigate }) {
  // Navigation taxonomy configuration matching Stitch exported screens
  const mainNavItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'query_stats' },
    { id: 'markets', label: 'Markets', icon: 'candlestick_chart' },
    { id: 'analysis', label: 'Analysis', icon: 'analytics' },
    { id: 'watchlist', label: 'Watchlist', icon: 'star' },
    { id: 'alerts', label: 'Alerts', icon: 'notifications_active' },
  ];

  const systemNavItems = [
    { id: 'settings', label: 'Settings', icon: 'settings' },
    { id: 'profile', label: 'Profile', icon: 'account_circle' },
    { id: 'landing', label: 'Landing Page', icon: 'home' },
  ];

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-surface-container-lowest border-r border-outline-variant/30 z-50 flex flex-col justify-between select-none">
      <div className="flex flex-col">
        {/* Brand Header */}
        <div 
          onClick={() => onNavigate('landing')}
          className="h-16 px-unit-lg flex items-center gap-unit-sm border-b border-outline-variant/30 cursor-pointer hover:bg-surface-container-low/50 transition-colors"
        >
          <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-on-primary shadow-sm flex-shrink-0">
            <span className="material-symbols-outlined text-xl">query_stats</span>
          </div>
          <div className="flex flex-col">
            <span className="font-headline-sm text-headline-sm tracking-tight text-on-surface font-semibold">
              QuantStream
            </span>
            <span className="font-mono-data-sm text-[10px] text-secondary -mt-1 tracking-widest uppercase font-medium">
              Institutional
            </span>
          </div>
        </div>

        {/* Main Intelligence Navigation Section */}
        <div className="px-unit-sm py-unit-base">
          <div className="px-unit-sm mb-unit-xs">
            <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">
              Intelligence Platform
            </span>
          </div>
          <nav className="flex flex-col gap-unit-2xs">
            {mainNavItems.map((item) => {
              const isActive = currentPath === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`w-full flex items-center gap-unit-md px-unit-sm py-unit-sm rounded-lg transition-colors text-left ${
                    isActive
                      ? 'bg-primary-fixed text-on-primary-fixed font-semibold shadow-sm'
                      : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
                  }`}
                >
                  <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                  <span className="font-body-md text-body-md">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* System & Account Taxonomy Footer Section */}
      <div className="px-unit-sm py-unit-base border-t border-outline-variant/30">
        <div className="px-unit-sm mb-unit-xs">
          <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">
            System
          </span>
        </div>
        <nav className="flex flex-col gap-unit-2xs">
          {systemNavItems.map((item) => {
            const isActive = currentPath === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center gap-unit-md px-unit-sm py-unit-sm rounded-lg transition-colors text-left ${
                  isActive
                    ? 'bg-primary-fixed text-on-primary-fixed font-semibold shadow-sm'
                    : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
                }`}
              >
                <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                <span className="font-body-md text-body-md">{item.label}</span>
              </button>
            );
          })}
          
          <button
            onClick={() => onNavigate('login')}
            className="w-full flex items-center gap-unit-md px-unit-sm py-unit-sm rounded-lg text-error hover:bg-error-container/40 transition-colors text-left"
          >
            <span className="material-symbols-outlined text-[20px]">logout</span>
            <span className="font-body-md text-body-md">Sign Out</span>
          </button>
        </nav>
      </div>
    </aside>
  );
}
