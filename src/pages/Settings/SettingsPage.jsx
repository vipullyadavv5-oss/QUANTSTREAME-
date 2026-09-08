import React, { useState } from 'react';
import Sidebar from '../../components/layout/Sidebar';
import Header from '../../components/layout/Header';

/**
 * Platform Settings Page Component
 * 
 * PURPOSE FOR FACULTY / INSTRUCTORS:
 * - Controls system preferences, data stream frequencies, security, and interface options.
 * - IMPORTANT: Enforces the calm light theme design system requirement (Dark mode toggle disabled for Phase 0).
 */
export default function SettingsPage({ currentPath, onNavigate }) {
  const [activeTab, setActiveTab] = useState('General');
  const tabs = ['General', 'Data Pipeline', 'Notifications', 'Security', 'API & Integration'];

  return (
    <div className="bg-background font-sans text-body-md text-on-surface antialiased min-h-screen">
      <Sidebar currentPath={currentPath} onNavigate={onNavigate} />

      <div className="pl-64">
        <Header 
          title="Platform Settings" 
          subtitle="Manage terminal preferences, pipeline configuration & account security." 
          onNavigate={onNavigate} 
        />

        <main className="w-full pt-16 bg-background">
          <div className="max-w-7xl mx-auto px-8 py-6 space-y-6">
            
            {/* Settings Tab Bar */}
            <div className="bg-surface-container-lowest p-unit-base rounded-xl border border-outline-variant/30 shadow-xs flex items-center gap-unit-xs overflow-x-auto">
              {tabs.map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-unit-base py-1.5 rounded-lg text-body-sm font-medium transition-colors whitespace-nowrap ${
                    activeTab === tab
                      ? 'bg-primary text-on-primary shadow-xs font-semibold'
                      : 'bg-surface-container-low text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* General Preferences Panel */}
            <div className="bg-surface-container-lowest p-unit-xl rounded-xl border border-outline-variant/30 shadow-xs space-y-6">
              <div>
                <h3 className="font-headline-md text-headline-md text-on-surface font-semibold">
                  Theme & Visual Layout
                </h3>
                <p className="font-body-sm text-on-surface-variant">
                  QuantStream uses an institutional light palette optimized for optical clarity during extended analytical sessions.
                </p>
              </div>

              <div className="space-y-4">
                <div className="p-unit-base bg-surface-container-low/50 rounded-lg border border-outline-variant/30 flex items-center justify-between">
                  <div>
                    <span className="font-body-md font-semibold text-on-surface">Interface Theme</span>
                    <p className="font-body-sm text-xs text-on-surface-variant">Calm Light Palette (Fixed as per design guidelines)</p>
                  </div>
                  <span className="px-unit-sm py-1 bg-surface-container-lowest text-primary font-mono text-xs font-semibold rounded border border-outline-variant/30">
                    Light Theme Active
                  </span>
                </div>

                <div className="p-unit-base bg-surface-container-low/50 rounded-lg border border-outline-variant/30 flex items-center justify-between">
                  <div>
                    <span className="font-body-md font-semibold text-on-surface">Default Workstation Viewport</span>
                    <p className="font-body-sm text-xs text-on-surface-variant">Targeted for 1440 × 900 px desktop screens</p>
                  </div>
                  <span className="px-unit-sm py-1 bg-surface-container-lowest text-on-surface font-mono text-xs font-semibold rounded border border-outline-variant/30">
                    1440px Workstation
                  </span>
                </div>

                <div className="p-unit-base bg-surface-container-low/50 rounded-lg border border-outline-variant/30 flex items-center justify-between">
                  <div>
                    <span className="font-body-md font-semibold text-on-surface">Data Refresh Frequency</span>
                    <p className="font-body-sm text-xs text-on-surface-variant">Pipeline tick rate (Phase 0 Standby)</p>
                  </div>
                  <span className="px-unit-sm py-1 bg-primary-fixed/40 text-on-primary-fixed-variant font-mono text-xs font-semibold rounded border border-primary-fixed">
                    Stream Standby
                  </span>
                </div>
              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}
