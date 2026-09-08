import React, { useState } from 'react';
import Sidebar from '../../components/layout/Sidebar';
import Header from '../../components/layout/Header';
import StatusBadge from '../../components/common/StatusBadge';
import { INITIAL_MARKET_DIRECTORY } from '../../data/phase0State';

/**
 * Markets Stock Directory Page Component
 * 
 * PURPOSE FOR FACULTY / INSTRUCTORS:
 * - Provides an institutional directory table of tracked equities and sector indices.
 * - Enforces Phase 0 data discipline: price, 24h change, and volume metrics display "—" 
 *   until live market streams are connected.
 * - Provides search filtering and sector index tabs.
 */
export default function MarketsPage({ currentPath, onNavigate }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All');

  const filters = ['All', 'NIFTY 50', 'NIFTY BANK', 'NIFTY IT', 'Financial Services', 'Energy'];

  const filteredStocks = INITIAL_MARKET_DIRECTORY.filter(stock => {
    const matchesSearch = stock.symbol.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          stock.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          stock.sector.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = selectedFilter === 'All' || stock.sector.includes(selectedFilter) || selectedFilter === 'NIFTY 50';
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="bg-background font-sans text-body-md text-on-surface antialiased min-h-screen">
      <Sidebar currentPath={currentPath} onNavigate={onNavigate} />

      <div className="pl-64">
        <Header 
          title="Markets Stock Directory" 
          subtitle="Institutional asset directory & quantitative telemetry." 
          onNavigate={onNavigate} 
        />

        <main className="w-full pt-16 bg-background">
          <div className="max-w-7xl mx-auto px-8 py-6 space-y-6">
            
            {/* Filter Pills & Search Bar Section */}
            <div className="bg-surface-container-lowest p-unit-base rounded-xl border border-outline-variant/30 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-unit-base">
              <div className="flex items-center gap-unit-xs overflow-x-auto pb-1 md:pb-0">
                {filters.map(filter => (
                  <button
                    key={filter}
                    onClick={() => setSelectedFilter(filter)}
                    className={`px-unit-base py-1.5 rounded-lg text-body-sm font-medium transition-colors whitespace-nowrap ${
                      selectedFilter === filter
                        ? 'bg-primary text-on-primary shadow-xs font-semibold'
                        : 'bg-surface-container-low text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>

              <div className="relative flex items-center w-full md:w-72">
                <span className="material-symbols-outlined absolute left-3 text-outline text-lg pointer-events-none">search</span>
                <input 
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Filter by symbol or sector..."
                  className="w-full pl-9 pr-4 py-1.5 rounded-lg bg-surface-container-low border border-outline-variant/50 text-body-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary transition-colors"
                />
              </div>
            </div>

            {/* Stock Directory Data Table */}
            <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/30 shadow-xs overflow-hidden">
              <div className="px-unit-base py-unit-sm border-b border-outline-variant/20 flex items-center justify-between">
                <h3 className="font-headline-md text-headline-md text-on-surface font-semibold">
                  Tracked Assets Directory
                </h3>
                <span className="font-mono text-mono-data-sm text-on-surface-variant bg-surface-container-low px-unit-sm py-0.5 rounded">
                  Showing {filteredStocks.length} Assets
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-surface-container-low/70 border-b border-outline-variant/30 text-label-caps text-on-surface-variant uppercase tracking-wider font-semibold text-[11px]">
                      <th className="py-3 px-4">Symbol / Name</th>
                      <th className="py-3 px-4">Sector</th>
                      <th className="py-3 px-4 text-right">Market Price</th>
                      <th className="py-3 px-4 text-right">24h Change</th>
                      <th className="py-3 px-4 text-right">Volume</th>
                      <th className="py-3 px-4 text-center">Conviction</th>
                      <th className="py-3 px-4 text-center">Signal State</th>
                      <th className="py-3 px-4 text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant/20 font-body-sm text-body-sm">
                    {filteredStocks.map((stock) => (
                      <tr key={stock.symbol} className="hover:bg-surface-container-low/30 transition-colors">
                        <td className="py-3 px-4">
                          <div className="flex flex-col">
                            <span className="font-mono text-mono-data-md font-bold text-on-surface">{stock.symbol}</span>
                            <span className="text-xs text-on-surface-variant">{stock.name}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-on-surface-variant">{stock.sector}</td>
                        <td className="py-3 px-4 text-right font-mono text-mono-data-md font-medium text-on-surface">—</td>
                        <td className="py-3 px-4 text-right font-mono text-mono-data-md text-on-surface-variant">—</td>
                        <td className="py-3 px-4 text-right font-mono text-mono-data-md text-on-surface-variant">—</td>
                        <td className="py-3 px-4 text-center font-mono text-mono-data-md font-medium text-on-surface-variant">— / 100</td>
                        <td className="py-3 px-4 text-center">
                          <StatusBadge type="standby" label="Awaiting Stream" size="xs" />
                        </td>
                        <td className="py-3 px-4 text-center">
                          <button 
                            onClick={() => onNavigate('watchlist')}
                            className="px-2 py-1 rounded bg-surface-container-low hover:bg-surface-container text-primary font-mono text-xs font-semibold border border-outline-variant/30 transition-colors"
                          >
                            + Watchlist
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}
