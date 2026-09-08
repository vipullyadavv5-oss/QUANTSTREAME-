import React, { useState } from 'react';
import Sidebar from '../../components/layout/Sidebar';
import Header from '../../components/layout/Header';
import EmptyState from '../../components/common/EmptyState';

/**
 * Smart Market Alerts Page Component
 * 
 * PURPOSE FOR FACULTY / INSTRUCTORS:
 * - Manages automated signal threshold rules, price alerts, and algorithmic conviction shift triggers.
 * - Displays active rule categories and notification feed standby state.
 */
export default function AlertsPage({ currentPath, onNavigate }) {
  const [activeTab, setActiveTab] = useState('All Alerts');
  const tabs = ['All Alerts', 'Price Thresholds', 'Conviction Shifts', 'Technical Breakouts', 'System Alerts'];

  return (
    <div className="bg-background font-sans text-body-md text-on-surface antialiased min-h-screen">
      <Sidebar currentPath={currentPath} onNavigate={onNavigate} />

      <div className="pl-64">
        <Header 
          title="Smart Market Alerts" 
          subtitle="Configure price threshold & algorithmic conviction shift triggers." 
          onNavigate={onNavigate} 
        />

        <main className="w-full pt-16 bg-background">
          <div className="max-w-7xl mx-auto px-8 py-6 space-y-6">
            
            {/* Toolbar: Category Filters & Create Alert Action */}
            <div className="bg-surface-container-lowest p-unit-base rounded-xl border border-outline-variant/30 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-unit-base">
              <div className="flex items-center gap-unit-xs overflow-x-auto pb-1 md:pb-0">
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

              <button 
                onClick={() => alert("Create Alert Rule dialog ready for Phase 1.")}
                className="px-unit-base py-1.5 bg-primary hover:bg-primary-container text-on-primary text-body-sm font-semibold rounded-lg shadow-xs flex items-center justify-center gap-1 transition-colors self-start md:self-auto"
              >
                <span className="material-symbols-outlined text-sm">notifications_active</span>
                <span>Create Alert Rule</span>
              </button>
            </div>

            {/* Alert Operational Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-unit-base">
              <div className="bg-surface-container-lowest p-unit-base rounded-xl border border-outline-variant/30 shadow-xs">
                <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">Active Alert Rules</span>
                <div className="font-mono text-2xl font-bold text-on-surface mt-1">0</div>
              </div>

              <div className="bg-surface-container-lowest p-unit-base rounded-xl border border-outline-variant/30 shadow-xs">
                <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">Triggered Today</span>
                <div className="font-mono text-2xl font-bold text-on-surface mt-1">0</div>
              </div>

              <div className="bg-surface-container-lowest p-unit-base rounded-xl border border-outline-variant/30 shadow-xs">
                <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">Pipeline Readiness</span>
                <div className="font-mono text-base font-semibold text-primary mt-1">Standby Mode</div>
              </div>
            </div>

            {/* Active Alert Rules Table Container */}
            <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/30 shadow-xs overflow-hidden">
              <div className="px-unit-base py-unit-sm border-b border-outline-variant/20 flex items-center justify-between">
                <h3 className="font-headline-md text-headline-md text-on-surface font-semibold">
                  Alert Rules Feed
                </h3>
                <span className="font-mono text-mono-data-sm text-on-surface-variant bg-surface-container-low px-unit-sm py-0.5 rounded">
                  0 Rules Configured
                </span>
              </div>

              <EmptyState 
                icon="notifications"
                title="No alert rules created"
                description="Set price bounds or conviction score shift triggers to receive instant system notifications."
                actionLabel="Create First Alert"
                onAction={() => alert("Create Alert Rule dialog ready for Phase 1.")}
              />
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}
