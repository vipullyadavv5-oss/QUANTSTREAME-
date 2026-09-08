import React from 'react';

/**
 * Reusable Workstation Header Component
 * 
 * PURPOSE FOR FACULTY / INSTRUCTORS:
 * - Displays the workstation top bar with active page title and description.
 * - Highlights the Phase 0 "DATA PIPELINE IN PROGRESS" status indicator.
 * - Includes a global asset search bar placeholder (⌘K keyboard shortcut ready).
 */
export default function Header({ title = "QuantStream Terminal", subtitle = "Your market intelligence overview.", onNavigate }) {
  return (
    <header className="fixed top-0 left-64 right-0 h-16 bg-surface-container-lowest/90 backdrop-blur-md border-b border-outline-variant/30 z-40 px-unit-xl flex items-center justify-between select-none">
      {/* Title & Page Context */}
      <div className="flex items-center gap-unit-base">
        <div className="w-7 h-7 rounded bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
          <span className="material-symbols-outlined text-lg">insights</span>
        </div>
        <div className="flex flex-col">
          <span className="font-headline-sm text-headline-sm text-on-surface font-semibold tracking-tight">
            {title}
          </span>
          <span className="font-body-sm text-body-sm text-on-surface-variant">
            {subtitle}
          </span>
        </div>
      </div>

      {/* Global Search & System Status Badges */}
      <div className="flex items-center gap-unit-base">
        {/* Global Search Bar Placeholder */}
        <div className="relative flex items-center hidden md:flex">
          <span className="material-symbols-outlined absolute left-unit-sm text-[18px] text-on-surface-variant pointer-events-none">
            search
          </span>
          <input 
            type="text"
            placeholder="Search stocks, indices..." 
            className="bg-surface-container-low border border-outline-variant/50 rounded-lg pl-9 pr-14 py-unit-xs font-body-sm text-body-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary w-64 transition-all"
            readOnly
            onClick={() => alert("Search Index is initializing in Phase 0 standby state.")}
          />
          <span className="absolute right-unit-sm font-mono-data-sm text-mono-data-sm bg-surface-container px-unit-xs py-unit-2xs rounded text-on-surface-variant border border-outline-variant/30">
            ⌘K
          </span>
        </div>

        {/* Phase 0 Data Pipeline Status Indicator */}
        <div className="flex items-center gap-unit-xs bg-primary-fixed/40 border border-primary-fixed px-unit-sm py-unit-2xs rounded-full shadow-xs">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
          <span className="font-mono-data-sm text-mono-data-sm text-on-primary-fixed-variant font-medium tracking-tight">
            DATA PIPELINE IN PROGRESS
          </span>
        </div>

        {/* Notifications Alert Trigger */}
        <button 
          type="button"
          onClick={() => onNavigate && onNavigate('alerts')}
          className="p-unit-xs rounded-lg text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-colors relative"
          title="Market Alerts Feed"
        >
          <span className="material-symbols-outlined text-[20px]">notifications</span>
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-error rounded-full"></span>
        </button>

        {/* User Account Avatar Trigger */}
        <button
          onClick={() => onNavigate && onNavigate('profile')}
          className="w-8 h-8 rounded-full bg-primary flex items-center justify-center hover:opacity-90 transition-opacity text-on-primary shadow-xs"
          title="View User Profile"
        >
          <span className="material-symbols-outlined text-[18px]">person</span>
        </button>
      </div>
    </header>
  );
}
