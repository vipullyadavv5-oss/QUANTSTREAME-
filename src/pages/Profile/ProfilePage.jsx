import React from 'react';
import Sidebar from '../../components/layout/Sidebar';
import Header from '../../components/layout/Header';
import { INITIAL_USER_PROFILE } from '../../data/phase0State';

/**
 * User Profile & Account State Page Component
 * 
 * PURPOSE FOR FACULTY / INSTRUCTORS:
 * - Displays the active user profile, tier subscription, and Phase 0 workspace status.
 * - Allows viewing and updating user profile metadata.
 */
export default function ProfilePage({ currentPath, onNavigate }) {
  return (
    <div className="bg-background font-sans text-body-md text-on-surface antialiased min-h-screen">
      <Sidebar currentPath={currentPath} onNavigate={onNavigate} />

      <div className="pl-64">
        <Header 
          title="User Profile & Account State" 
          subtitle="Manage your institutional analyst identity & platform subscriptions." 
          onNavigate={onNavigate} 
        />

        <main className="w-full pt-16 bg-background">
          <div className="max-w-7xl mx-auto px-8 py-6 space-y-6">
            
            {/* User Account Overview Card */}
            <div className="bg-surface-container-lowest p-unit-xl rounded-xl border border-outline-variant/30 shadow-xs flex flex-col md:flex-row items-center justify-between gap-unit-lg">
              <div className="flex items-center gap-unit-lg">
                <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-on-primary text-2xl font-bold shadow-xs">
                  <span className="material-symbols-outlined text-3xl">person</span>
                </div>
                <div>
                  <h2 className="font-headline-lg text-headline-lg text-on-surface font-semibold">
                    {INITIAL_USER_PROFILE.fullName}
                  </h2>
                  <p className="font-body-md text-on-surface-variant font-mono text-xs">
                    {INITIAL_USER_PROFILE.email}
                  </p>
                  <div className="flex items-center gap-unit-xs mt-2">
                    <span className="px-unit-sm py-0.5 bg-primary-fixed/40 text-on-primary-fixed-variant font-mono text-xs font-semibold rounded border border-primary-fixed">
                      {INITIAL_USER_PROFILE.tier}
                    </span>
                    <span className="px-unit-sm py-0.5 bg-surface-container-low text-on-surface-variant font-mono text-xs font-medium rounded border border-outline-variant/30">
                      Role: {INITIAL_USER_PROFILE.role}
                    </span>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => alert("Profile update feature ready for Phase 1.")}
                className="px-unit-lg py-2 bg-surface-container-low hover:bg-surface-container text-on-surface font-headline-sm rounded-lg border border-outline-variant/50 transition-colors"
              >
                Edit Profile
              </button>
            </div>

            {/* Profile Detail Sections Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-unit-base">
              
              {/* Left Column: Personal Information Form (7 cols) */}
              <div className="lg:col-span-7 bg-surface-container-lowest p-unit-xl rounded-xl border border-outline-variant/30 shadow-xs space-y-4">
                <h3 className="font-headline-md text-headline-md text-on-surface font-semibold pb-unit-xs border-b border-outline-variant/20">
                  Personal Information
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-unit-md">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-on-surface-variant mb-1">Full Name</label>
                    <input 
                      type="text" 
                      defaultValue={INITIAL_USER_PROFILE.fullName}
                      className="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/50 font-body-sm text-on-surface focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-on-surface-variant mb-1">Email Address</label>
                    <input 
                      type="email" 
                      defaultValue={INITIAL_USER_PROFILE.email}
                      className="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/50 font-body-sm text-on-surface focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-on-surface-variant mb-1">Platform Role</label>
                  <input 
                    type="text" 
                    defaultValue={INITIAL_USER_PROFILE.role}
                    className="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/50 font-body-sm text-on-surface focus:outline-none"
                  />
                </div>
              </div>

              {/* Right Column: Platform Connection Status (5 cols) */}
              <div className="lg:col-span-5 bg-surface-container-lowest p-unit-xl rounded-xl border border-outline-variant/30 shadow-xs space-y-4">
                <h3 className="font-headline-md text-headline-md text-on-surface font-semibold pb-unit-xs border-b border-outline-variant/20">
                  Data Feed Subscriptions
                </h3>

                <div className="space-y-3">
                  <div className="p-unit-sm bg-surface-container-low/50 rounded-lg flex items-center justify-between">
                    <span className="font-body-sm text-on-surface font-medium">NSE / BSE Tick Feed</span>
                    <span className="font-mono text-xs text-primary font-semibold">Standby</span>
                  </div>

                  <div className="p-unit-sm bg-surface-container-low/50 rounded-lg flex items-center justify-between">
                    <span className="font-body-sm text-on-surface font-medium">Conviction Score ML Engine</span>
                    <span className="font-mono text-xs text-primary font-semibold">Standby</span>
                  </div>

                  <div className="p-unit-sm bg-surface-container-low/50 rounded-lg flex items-center justify-between">
                    <span className="font-body-sm text-on-surface font-medium">Technical Signals API</span>
                    <span className="font-mono text-xs text-primary font-semibold">Standby</span>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </main>
      </div>
    </div>
  );
}
