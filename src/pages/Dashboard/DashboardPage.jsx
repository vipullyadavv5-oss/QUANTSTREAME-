import React from 'react';
import Sidebar from '../../components/layout/Sidebar';
import Header from '../../components/layout/Header';
import MarketCard from '../../components/cards/MarketCard';
import ConvictionScore from '../../components/charts/ConvictionScore';
import EmptyState from '../../components/common/EmptyState';
import { INITIAL_INDICES } from '../../data/phase0State';

/**
 * Main Terminal Dashboard Page Component
 * 
 * PURPOSE FOR FACULTY / INSTRUCTORS:
 * - Central command overview of QuantStream terminal.
 * - Renders top index market cards (NIFTY 50, SENSEX, BANK NIFTY, NIFTY FIN SERVICE).
 * - Houses the primary Market Intelligence chart canvas standby state and Conviction Score gauge.
 * - Displays quick action triggers for navigating to Markets, Analysis, and Alerts.
 */
export default function DashboardPage({ currentPath, onNavigate }) {
  return (
    <div className="bg-background font-sans text-body-md text-on-surface antialiased min-h-screen">
      {/* Shared Sidebar Component */}
      <Sidebar currentPath={currentPath} onNavigate={onNavigate} />

      {/* Main Terminal Viewport Wrapper */}
      <div className="pl-64">
        {/* Shared Header Component */}
        <Header 
          title="QuantStream Terminal" 
          subtitle="Your market intelligence overview." 
          onNavigate={onNavigate} 
        />

        <main className="w-full pt-16 bg-background">
          <div className="max-w-7xl mx-auto px-8 py-6 space-y-6">
            <div className="flex flex-col w-full gap-unit-xl pb-unit-2xl">
              
              {/* SECTION 1: MARKET OVERVIEW INDEX TICKERS */}
              <section className="flex flex-col gap-unit-md w-full">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-unit-sm">
                    <h2 className="font-headline-md text-headline-md text-on-surface font-semibold">
                      Market Overview
                    </h2>
                    <span className="font-mono-data-sm text-[11px] text-on-surface-variant bg-surface-container-low px-2 py-0.5 rounded border border-outline-variant/30">
                      NSE / BSE Stream
                    </span>
                  </div>
                </div>

                {/* 4 Compact Index Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-unit-base">
                  {INITIAL_INDICES.map((idxItem) => (
                    <MarketCard 
                      key={idxItem.id} 
                      symbol={idxItem.symbol} 
                      price={idxItem.price} 
                      change={idxItem.change} 
                    />
                  ))}
                </div>
              </section>

              {/* SECTION 2: MAIN ANALYTICS & CONVICTION SCORE */}
              <section className="grid grid-cols-1 lg:grid-cols-12 gap-unit-base w-full">
                {/* Left Panel: Market Intelligence Chart Placeholder (8 Cols) */}
                <div className="lg:col-span-8 bg-surface-container-lowest rounded-xl p-unit-base border border-outline-variant/30 shadow-xs flex flex-col justify-between">
                  <div>
                    {/* Header with Asset Switcher */}
                    <div className="flex flex-wrap items-center justify-between gap-unit-sm pb-unit-sm border-b border-outline-variant/20">
                      <div className="flex items-center gap-unit-md">
                        <h3 className="font-headline-md text-headline-md text-on-surface font-semibold">
                          Market Intelligence
                        </h3>
                        <div className="flex items-center gap-unit-2xs bg-surface-container-low p-0.5 rounded-lg border border-outline-variant/30">
                          <button className="bg-surface-container-lowest text-on-surface font-mono-data-sm text-mono-data-sm px-unit-sm py-1 rounded shadow-xs font-semibold">
                            NIFTY 50
                          </button>
                          <button className="text-on-surface-variant hover:text-on-surface font-mono-data-sm text-mono-data-sm px-unit-sm py-1 rounded transition-colors">
                            SENSEX
                          </button>
                          <button className="text-on-surface-variant hover:text-on-surface font-mono-data-sm text-mono-data-sm px-unit-sm py-1 rounded transition-colors">
                            BANK NIFTY
                          </button>
                        </div>
                      </div>

                      {/* Time Range Filter Buttons */}
                      <div className="flex items-center bg-surface-container-low p-0.5 rounded-lg border border-outline-variant/30">
                        {['1D', '1W', '1M', '3M', '1Y'].map((range, idx) => (
                          <button 
                            key={range} 
                            className={`px-2 py-0.5 font-mono-data-sm text-mono-data-sm ${
                              idx === 1 
                                ? 'bg-surface-container-lowest text-on-surface rounded shadow-xs font-semibold' 
                                : 'text-on-surface-variant hover:text-on-surface'
                            }`}
                          >
                            {range}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Chart Canvas Empty Standby Overlay */}
                    <div className="relative w-full h-80 rounded-lg bg-surface-container-low/40 border border-outline-variant/20 overflow-hidden flex items-center justify-center mt-unit-sm">
                      {/* Grid Background Lines */}
                      <div className="absolute inset-0 grid grid-cols-6 grid-rows-5 pointer-events-none opacity-40">
                        {Array.from({ length: 30 }).map((_, i) => (
                          <div key={i} className="border-b border-r border-outline-variant/30" />
                        ))}
                      </div>

                      {/* Baseline Path */}
                      <svg className="absolute inset-0 w-full h-full text-primary-fixed-dim/30 pointer-events-none" preserveAspectRatio="none" viewBox="0 0 600 240">
                        <path d="M0 160 Q 150 140, 300 150 T 600 130" fill="none" stroke="currentColor" strokeDasharray="4 6" strokeWidth="2" />
                      </svg>

                      {/* Standby Card Overlay */}
                      <div className="relative z-10 flex flex-col items-center text-center max-w-sm px-unit-lg py-unit-base bg-surface-container-lowest/90 backdrop-blur rounded-xl shadow-md border border-outline-variant/30">
                        <div className="w-10 h-10 rounded-full bg-primary-fixed/30 flex items-center justify-center text-primary mb-unit-sm">
                          <span className="material-symbols-outlined text-[22px]">radar</span>
                        </div>
                        <h4 className="font-headline-sm text-headline-sm text-on-surface font-semibold mb-1">
                          Awaiting Market Data
                        </h4>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          Live market visualization will appear here once the real-time data pipeline is connected.
                        </p>
                      </div>

                      {/* Bottom Time Coordinates */}
                      <div className="absolute bottom-2 left-3 right-3 flex justify-between text-on-surface-variant font-mono-data-sm text-[11px] pointer-events-none opacity-60">
                        <span>09:15 IST</span>
                        <span>11:30</span>
                        <span>13:30</span>
                        <span>15:30 IST</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Panel: Algorithmic Conviction Score Gauge (4 Cols) */}
                <div className="lg:col-span-4">
                  <ConvictionScore score={null} status="Awaiting Data" />
                </div>
              </section>

              {/* SECTION 3: WATCHLIST & RECENT ALERTS PREVIEW */}
              <section className="grid grid-cols-1 lg:grid-cols-12 gap-unit-base w-full">
                {/* Watchlist Preview (8 Cols) */}
                <div className="lg:col-span-8 bg-surface-container-lowest rounded-xl p-unit-base border border-outline-variant/30 shadow-xs flex flex-col justify-between">
                  <div className="flex items-center justify-between pb-unit-sm border-b border-outline-variant/20">
                    <h3 className="font-headline-md text-headline-md text-on-surface font-semibold">
                      Watchlist Summary
                    </h3>
                    <button 
                      onClick={() => onNavigate('watchlist')}
                      className="font-body-sm text-body-sm text-primary hover:underline font-semibold flex items-center gap-1"
                    >
                      <span>Open Watchlist</span>
                      <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </button>
                  </div>
                  
                  <EmptyState 
                    icon="satellite_alt"
                    title="Watchlist Pipeline Standby"
                    description="Connect market data stream to track custom symbol watchlists in real-time."
                    actionLabel="Manage Watchlist"
                    onAction={() => onNavigate('watchlist')}
                  />
                </div>

                {/* Recent Alerts Feed (4 Cols) */}
                <div className="lg:col-span-4 bg-surface-container-lowest rounded-xl p-unit-base border border-outline-variant/30 shadow-xs flex flex-col justify-between">
                  <div className="flex items-center justify-between pb-unit-sm border-b border-outline-variant/20">
                    <h3 className="font-headline-md text-headline-md text-on-surface font-semibold">
                      Recent Alerts
                    </h3>
                    <button 
                      onClick={() => onNavigate('alerts')}
                      className="font-body-sm text-body-sm text-primary hover:underline font-semibold flex items-center gap-1"
                    >
                      <span>View Alerts</span>
                      <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </button>
                  </div>

                  <div className="py-8 flex flex-col items-center justify-center text-center">
                    <div className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface-variant mb-2">
                      <span className="material-symbols-outlined text-xl">notifications</span>
                    </div>
                    <h4 className="font-headline-sm text-headline-sm text-on-surface font-semibold">No alerts yet</h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant max-w-xs mt-1">
                      Important market threshold signals will appear here.
                    </p>
                  </div>
                </div>
              </section>

              {/* SECTION 4: QUICK ACTION NAVIGATION CARDS */}
              <section className="grid grid-cols-1 md:grid-cols-3 gap-unit-base w-full">
                <div 
                  onClick={() => onNavigate('markets')}
                  className="bg-surface-container-lowest p-unit-base rounded-xl border border-outline-variant/30 shadow-xs hover:shadow-md transition-all flex items-center justify-between cursor-pointer group"
                >
                  <div className="flex items-center gap-unit-md">
                    <div className="w-10 h-10 rounded-lg bg-surface-container-low group-hover:bg-primary-fixed/40 transition-colors flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined text-[22px]">candlestick_chart</span>
                    </div>
                    <div>
                      <h4 className="font-headline-sm text-headline-sm text-on-surface font-semibold">Explore Markets</h4>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">Browse stock directory & indices</p>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors">chevron_right</span>
                </div>

                <div 
                  onClick={() => onNavigate('analysis')}
                  className="bg-surface-container-lowest p-unit-base rounded-xl border border-outline-variant/30 shadow-xs hover:shadow-md transition-all flex items-center justify-between cursor-pointer group"
                >
                  <div className="flex items-center gap-unit-md">
                    <div className="w-10 h-10 rounded-lg bg-surface-container-low group-hover:bg-primary-fixed/40 transition-colors flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined text-[22px]">analytics</span>
                    </div>
                    <div>
                      <h4 className="font-headline-sm text-headline-sm text-on-surface font-semibold">Technical Analysis</h4>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">Inspect quantitative signals</p>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors">chevron_right</span>
                </div>

                <div 
                  onClick={() => onNavigate('alerts')}
                  className="bg-surface-container-lowest p-unit-base rounded-xl border border-outline-variant/30 shadow-xs hover:shadow-md transition-all flex items-center justify-between cursor-pointer group"
                >
                  <div className="flex items-center gap-unit-md">
                    <div className="w-10 h-10 rounded-lg bg-surface-container-low group-hover:bg-primary-fixed/40 transition-colors flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined text-[22px]">notifications_active</span>
                    </div>
                    <div>
                      <h4 className="font-headline-sm text-headline-sm text-on-surface font-semibold">Smart Alerts</h4>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">Configure threshold triggers</p>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors">chevron_right</span>
                </div>
              </section>

            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
