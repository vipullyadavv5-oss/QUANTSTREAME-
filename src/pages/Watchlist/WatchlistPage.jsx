import React, { useState } from 'react';
import Sidebar from '../../components/layout/Sidebar';
import Header from '../../components/layout/Header';
import EmptyState from '../../components/common/EmptyState';

/**
 * Watchlist & Conviction Tracker Page Component
 * 
 * PURPOSE FOR FACULTY / INSTRUCTORS:
 * - Enables users to organize custom asset watchlists and track individual conviction scores.
 * - Displays summary stat cards (Total Symbols, Avg Conviction, Bullish Signals, Alerts Active).
 * - Enforces Phase 0 standby state when watchlists are initialized empty.
 */
export default function WatchlistPage({ currentPath, onNavigate }) {
  const [activeTab, setActiveTab] = useState('Primary Watchlist');
  const tabs = ['Primary Watchlist', 'Banking & Financials', 'Tech Growth', 'High Conviction'];

  return (
    <div className="bg-background font-sans text-body-md text-on-surface antialiased min-h-screen">
      <Sidebar currentPath={currentPath} onNavigate={onNavigate} />

      <div className="pl-64">
        <Header 
          title="Watchlist & Conviction Tracker" 
          subtitle="Track custom asset portfolios & algorithmic conviction metrics." 
          onNavigate={onNavigate} 
        />

        <main className="w-full pt-16 bg-background">
          <div className="max-w-7xl mx-auto px-8 py-6 space-y-6">
            
            {/* Top Bar: Tabs & Create Watchlist Action */}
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
                onClick={() => alert("Create Watchlist modal ready for Phase 1.")}
                className="px-unit-base py-1.5 bg-primary hover:bg-primary-container text-on-primary text-body-sm font-semibold rounded-lg shadow-xs flex items-center justify-center gap-1 transition-colors self-start md:self-auto"
              >
                <span className="material-symbols-outlined text-sm">add</span>
                <span>Create Watchlist</span>
              </button>
            </div>

            {/* Watchlist Summary Metric Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-unit-base">
              <div className="bg-surface-container-lowest p-unit-base rounded-xl border border-outline-variant/30 shadow-xs">
                <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">Tracked Symbols</span>
                <div className="font-mono text-2xl font-bold text-on-surface mt-1">0</div>
              </div>

              <div className="bg-surface-container-lowest p-unit-base rounded-xl border border-outline-variant/30 shadow-xs">
                <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">Avg Conviction</span>
                <div className="font-mono text-2xl font-bold text-on-surface-variant mt-1">— / 100</div>
              </div>

              <div className="bg-surface-container-lowest p-unit-base rounded-xl border border-outline-variant/30 shadow-xs">
                <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">Bullish Signals</span>
                <div className="font-mono text-2xl font-bold text-on-surface mt-1">0</div>
              </div>

              <div className="bg-surface-container-lowest p-unit-base rounded-xl border border-outline-variant/30 shadow-xs">
                <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">Alerts Active</span>
                <div className="font-mono text-2xl font-bold text-on-surface mt-1">0</div>
              </div>
            </div>

            {/* Main Watchlist Table Container */}
            <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/30 shadow-xs overflow-hidden">
              <div className="px-unit-base py-unit-sm border-b border-outline-variant/20 flex items-center justify-between">
                <h3 className="font-headline-md text-headline-md text-on-surface font-semibold">
                  {activeTab} Table
                </h3>
                <span className="font-mono text-mono-data-sm text-on-surface-variant bg-surface-container-low px-unit-sm py-0.5 rounded">
                  0 Items
                </span>
              </div>

              <EmptyState 
                icon="star"
                title="Your watchlist is empty"
                description="Add stocks or market indices to this watchlist to track price changes and conviction scores."
                actionLabel="Explore Markets Directory"
                onAction={() => onNavigate('markets')}
              />
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}
