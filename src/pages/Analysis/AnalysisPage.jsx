import React, { useState } from 'react';
import Sidebar from '../../components/layout/Sidebar';
import Header from '../../components/layout/Header';
import StatusBadge from '../../components/common/StatusBadge';
import EmptyState from '../../components/common/EmptyState';

/**
 * Technical Analysis & Signals Workspace Component
 * 
 * PURPOSE FOR FACULTY / INSTRUCTORS:
 * - Dedicated workstation page for deep-dive technical signal synthesis (RVI, MACD, RSI indicators).
 * - Houses multi-timeframe asset switches and quantitative signal breakdown cards.
 * - In Phase 0, indicators and algorithmic signal tables reflect standby pipeline states.
 */
export default function AnalysisPage({ currentPath, onNavigate }) {
  const [selectedAsset, setSelectedAsset] = useState('NIFTY 50');
  const [timeframe, setTimeframe] = useState('1D');
  const [activeTab, setActiveTab] = useState('RVI');

  const assets = ['NIFTY 50', 'SENSEX', 'RELIANCE', 'TCS', 'HDFCBANK', 'INFY'];
  const timeframes = ['15M', '1H', '4H', '1D', '1W'];
  const indicators = ['RVI (Relative Volatility)', 'MACD Oscillator', 'RSI Momentum', 'Volume Profile'];

  return (
    <div className="bg-background font-sans text-body-md text-on-surface antialiased min-h-screen">
      <Sidebar currentPath={currentPath} onNavigate={onNavigate} />

      <div className="pl-64">
        <Header 
          title="Technical Analysis & Signals" 
          subtitle="Multi-factor technical indicator synthesis & algorithmic signals." 
          onNavigate={onNavigate} 
        />

        <main className="w-full pt-16 bg-background">
          <div className="max-w-7xl mx-auto px-8 py-6 space-y-6">
            
            {/* Top Toolbar: Asset & Timeframe Selectors */}
            <div className="bg-surface-container-lowest p-unit-base rounded-xl border border-outline-variant/30 shadow-xs flex flex-wrap items-center justify-between gap-unit-md">
              <div className="flex items-center gap-unit-sm">
                <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider font-semibold">
                  Asset:
                </span>
                <div className="flex items-center gap-unit-xs">
                  {assets.map(a => (
                    <button
                      key={a}
                      onClick={() => setSelectedAsset(a)}
                      className={`px-unit-sm py-1 rounded text-mono-data-sm font-semibold transition-colors ${
                        selectedAsset === a
                          ? 'bg-primary text-on-primary shadow-xs'
                          : 'bg-surface-container-low text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      {a}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-unit-sm">
                <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider font-semibold">
                  Timeframe:
                </span>
                <div className="flex items-center gap-unit-2xs bg-surface-container-low p-0.5 rounded-lg border border-outline-variant/30">
                  {timeframes.map(tf => (
                    <button
                      key={tf}
                      onClick={() => setTimeframe(tf)}
                      className={`px-2.5 py-0.5 text-mono-data-sm font-mono transition-colors rounded ${
                        timeframe === tf
                          ? 'bg-surface-container-lowest text-on-surface font-semibold shadow-xs'
                          : 'text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      {tf}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Main Section: Chart Canvas + Signal Summary Sidebar */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-unit-base">
              
              {/* Left Column: Technical Indicator Chart Canvas (8 cols) */}
              <div className="lg:col-span-8 bg-surface-container-lowest rounded-xl p-unit-base border border-outline-variant/30 shadow-xs flex flex-col justify-between">
                <div>
                  {/* Indicator Tabs */}
                  <div className="flex items-center gap-unit-sm pb-unit-sm border-b border-outline-variant/20">
                    {indicators.map(ind => (
                      <button
                        key={ind}
                        onClick={() => setActiveTab(ind.split(' ')[0])}
                        className={`text-body-sm font-semibold pb-1 transition-colors border-b-2 ${
                          activeTab === ind.split(' ')[0]
                            ? 'border-primary text-primary'
                            : 'border-transparent text-on-surface-variant hover:text-on-surface'
                        }`}
                      >
                        {ind}
                      </button>
                    ))}
                  </div>

                  <EmptyState 
                    icon="candlestick_chart"
                    title={`Awaiting Market Data for ${selectedAsset}`}
                    description="Technical indicator calculations (RVI/MACD/RSI) will stream in real-time once the market pipeline activates."
                  />
                </div>
              </div>

              {/* Right Column: Algorithmic Signal Summary (4 cols) */}
              <div className="lg:col-span-4 bg-surface-container-lowest rounded-xl p-unit-base border border-outline-variant/30 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-unit-sm border-b border-outline-variant/20 mb-unit-md">
                    <h3 className="font-headline-md text-headline-md text-on-surface font-semibold">
                      Signal Breakdown
                    </h3>
                    <StatusBadge type="standby" label="Phase 0" size="xs" />
                  </div>

                  <div className="space-y-3">
                    <div className="p-unit-sm bg-surface-container-low/50 rounded-lg flex items-center justify-between">
                      <span className="font-body-sm text-on-surface font-medium">Trend Vector</span>
                      <span className="font-mono text-mono-data-sm text-on-surface-variant font-medium">—</span>
                    </div>
                    <div className="p-unit-sm bg-surface-container-low/50 rounded-lg flex items-center justify-between">
                      <span className="font-body-sm text-on-surface font-medium">Volatility Index (RVI)</span>
                      <span className="font-mono text-mono-data-sm text-on-surface-variant font-medium">—</span>
                    </div>
                    <div className="p-unit-sm bg-surface-container-low/50 rounded-lg flex items-center justify-between">
                      <span className="font-body-sm text-on-surface font-medium">MACD Divergence</span>
                      <span className="font-mono text-mono-data-sm text-on-surface-variant font-medium">—</span>
                    </div>
                    <div className="p-unit-sm bg-surface-container-low/50 rounded-lg flex items-center justify-between">
                      <span className="font-body-sm text-on-surface font-medium">Order Flow Liquidity</span>
                      <span className="font-mono text-mono-data-sm text-on-surface-variant font-medium">—</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-outline-variant/20">
                  <div className="flex items-center justify-between text-xs text-on-surface-variant">
                    <span>Signal Quality</span>
                    <span className="font-mono font-medium text-on-surface">Standby</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Quantitative Algorithmic Signals Table */}
            <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/30 shadow-xs overflow-hidden">
              <div className="px-unit-base py-unit-sm border-b border-outline-variant/20 flex items-center justify-between">
                <h3 className="font-headline-md text-headline-md text-on-surface font-semibold">
                  Quantitative Strategy Signal Feed
                </h3>
                <span className="font-mono text-mono-data-sm text-on-surface-variant bg-surface-container-low px-unit-sm py-0.5 rounded">
                  0 Active Signals
                </span>
              </div>

              <div className="p-8 text-center flex flex-col items-center justify-center text-on-surface-variant">
                <span className="material-symbols-outlined text-3xl text-outline mb-2">analytics</span>
                <p className="font-headline-sm font-semibold text-on-surface">No Signals Generated</p>
                <p className="font-body-sm text-xs max-w-sm mt-1">
                  Algorithmic trading signals will populate this feed automatically as technical patterns are detected.
                </p>
              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}
