import React from 'react';

/**
 * Landing Page Component
 * 
 * PURPOSE FOR FACULTY / INSTRUCTORS:
 * - Public entry point introducing the QuantStream platform core philosophy: 
 *   FROM DATA → TO DECISION (CAPTURE → STREAM → ANALYZE → INTERPRET → VISUALIZE).
 * - Showcases hero workstation summary, architecture pipeline, feature cards, and methodology.
 * - Provides entry buttons to Sign In, Sign Up, and Dashboard.
 */
export default function LandingPage({ onNavigate }) {
  return (
    <div className="min-h-screen bg-surface selection:bg-primary-fixed selection:text-on-primary-fixed">
      {/* Landing Header / Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-surface-container-lowest/95 backdrop-blur-md border-b border-outline-variant/30">
        <div className="h-16 w-full max-w-[1400px] mx-auto px-grid-margin flex items-center justify-between gap-unit-base">
          <div className="flex items-center gap-unit-xl shrink-0 cursor-pointer" onClick={() => onNavigate('landing')}>
            <div className="flex items-center gap-unit-xs">
              <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-on-primary shadow-sm">
                <span className="material-symbols-outlined text-xl">query_stats</span>
              </div>
              <span className="font-headline-sm text-headline-sm tracking-tight text-on-surface font-semibold">
                QuantStream
              </span>
            </div>
          </div>
          
          <nav className="hidden lg:flex items-center gap-unit-xl h-full">
            <button onClick={() => onNavigate('dashboard')} className="text-on-surface hover:text-primary font-semibold py-unit-base transition-colors">
              Terminal Dashboard
            </button>
            <button onClick={() => onNavigate('markets')} className="text-on-surface-variant hover:text-on-surface font-body-md py-unit-base transition-colors">
              Markets Directory
            </button>
            <button onClick={() => onNavigate('analysis')} className="text-on-surface-variant hover:text-on-surface font-body-md py-unit-base transition-colors">
              Technical Analysis
            </button>
            <button onClick={() => onNavigate('watchlist')} className="text-on-surface-variant hover:text-on-surface font-body-md py-unit-base transition-colors">
              Watchlist Tracker
            </button>
            <button onClick={() => onNavigate('alerts')} className="text-on-surface-variant hover:text-on-surface font-body-md py-unit-base transition-colors">
              Smart Alerts
            </button>
          </nav>

          <div className="flex items-center gap-unit-md shrink-0">
            <button 
              onClick={() => onNavigate('login')}
              className="text-on-surface-variant hover:text-on-surface font-headline-sm px-unit-xs transition-colors"
            >
              Sign In
            </button>
            <button 
              onClick={() => onNavigate('signup')}
              className="inline-flex items-center justify-center px-unit-base py-unit-xs bg-primary text-on-primary font-headline-sm rounded hover:bg-primary-container transition-colors shadow-xs"
            >
              Get Started
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="w-full pt-16 min-h-screen">
        {/* 1. HERO SECTION */}
        <section className="w-full max-w-[1400px] mx-auto px-grid-margin pt-unit-2xl pb-unit-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-unit-2xl items-center">
            {/* Headline & Actions */}
            <div className="lg:col-span-5 flex flex-col gap-unit-md">
              <div className="flex flex-col gap-unit-sm">
                <div className="inline-flex items-center gap-unit-xs px-unit-sm py-0.5 rounded-full bg-primary-fixed/40 border border-primary-fixed text-on-primary-fixed-variant text-mono-data-sm w-max font-medium">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                  <span>PHASE 0 ARCHITECTURE READY</span>
                </div>
                <h1 className="font-display-xl text-4xl sm:text-5xl font-bold text-on-surface tracking-tight leading-[1.15]">
                  From Data<br/>to Decision.
                </h1>
                <p className="font-body-lg text-lg text-on-surface-variant">
                  Institutional market data streaming, algorithmic conviction scoring, and technical signal synthesis.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-unit-sm pt-unit-xs">
                <button 
                  onClick={() => onNavigate('dashboard')}
                  className="inline-flex items-center justify-center gap-unit-xs px-unit-lg py-unit-sm bg-primary text-on-primary font-headline-sm rounded shadow-xs hover:bg-primary-container transition-all"
                >
                  <span>Launch Terminal</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>
                <button 
                  onClick={() => onNavigate('signup')}
                  className="inline-flex items-center justify-center gap-unit-xs px-unit-lg py-unit-sm bg-surface-container-lowest border border-outline-variant/50 text-on-surface font-headline-sm rounded shadow-xs hover:bg-surface-container-low transition-all"
                >
                  <span>Create Account</span>
                </button>
              </div>
            </div>

            {/* Workstation Preview Card */}
            <div className="lg:col-span-7 rounded-xl bg-surface-container-lowest border border-outline-variant/30 text-on-surface p-unit-base shadow-sm flex flex-col gap-unit-base">
              <div className="flex items-center justify-between border-b border-outline-variant/20 pb-unit-sm">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-outline-variant/40"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-outline-variant/40"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-outline-variant/40"></span>
                </div>
                <div className="inline-flex items-center gap-unit-xs px-unit-sm py-unit-2xs rounded bg-surface-container-low border border-outline-variant/30 text-on-surface-variant font-mono-data-sm text-[11px] font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
                  <span>MARKET PIPELINE • STANDBY</span>
                </div>
              </div>

              {/* Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-unit-md">
                <div className="p-unit-base bg-surface-container-low/50 border border-outline-variant/30 rounded flex flex-col justify-between gap-unit-base">
                  <div>
                    <div className="flex items-center justify-between mb-unit-xs">
                      <span className="font-headline-sm font-semibold text-on-surface">NIFTY 50</span>
                      <span className="font-mono-data-sm px-unit-xs py-unit-2xs bg-surface-container-lowest border border-outline-variant/30 rounded text-on-surface-variant">INDEX</span>
                    </div>
                    <div className="flex items-baseline gap-unit-xs">
                      <span className="font-mono-data-lg text-2xl font-bold text-on-surface-variant">—</span>
                      <span className="font-mono-data-sm text-on-surface-variant text-xs">Awaiting Data</span>
                    </div>
                  </div>

                  <div className="w-full h-24 bg-surface-container-lowest border border-outline-variant/30 rounded flex items-center justify-center p-unit-xs">
                    <svg className="w-full h-full" fill="none" viewBox="0 0 300 80">
                      <line x1="0" y1="20" x2="300" y2="20" stroke="#dee1f7" strokeWidth="1" />
                      <line x1="0" y1="40" x2="300" y2="40" stroke="#dee1f7" strokeWidth="1" />
                      <line x1="0" y1="60" x2="300" y2="60" stroke="#dee1f7" strokeWidth="1" />
                      <path d="M0,40 Q75,35 150,40 T300,40" stroke="#00657a" strokeWidth="1.5" strokeDasharray="4 4" />
                    </svg>
                  </div>
                </div>

                <div className="p-unit-base bg-surface-container-low/50 border border-outline-variant/30 rounded flex flex-col justify-between gap-unit-base">
                  <div>
                    <div className="flex items-center justify-between mb-unit-xs">
                      <span className="font-headline-sm font-semibold text-on-surface">Conviction Score</span>
                      <span className="font-mono-data-sm px-unit-xs py-unit-2xs bg-surface-container-lowest border border-outline-variant/30 rounded text-on-surface-variant">ALGO</span>
                    </div>
                    <div className="flex items-baseline gap-unit-xs">
                      <span className="font-mono-data-lg text-2xl font-bold text-on-surface-variant">— / 100</span>
                      <span className="font-mono-data-sm text-on-surface-variant text-xs">Awaiting Stream</span>
                    </div>
                  </div>

                  <div className="w-full h-24 bg-surface-container-lowest border border-outline-variant/30 rounded flex flex-col items-center justify-center p-unit-xs text-center">
                    <span className="material-symbols-outlined text-[28px] text-primary mb-1">radar</span>
                    <span className="font-headline-sm text-xs font-semibold text-on-surface">Algorithm Standby</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. CORE PIPELINE ARCHITECTURE SECTION */}
        <section className="w-full bg-surface-container-lowest border-y border-outline-variant/30 py-unit-2xl">
          <div className="max-w-[1400px] mx-auto px-grid-margin flex flex-col gap-unit-xl">
            <div className="text-center max-w-2xl mx-auto flex flex-col gap-unit-xs">
              <span className="font-label-caps text-label-caps text-primary uppercase tracking-wider">QuantStream Pipeline Architecture</span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface font-semibold">From Data Stream to Operational Decision</h2>
              <p className="font-body-md text-on-surface-variant">Five continuous operational phases converting noisy raw market ticks into high-conviction quantitative signals.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-unit-base">
              {[
                { step: "01", name: "CAPTURE", desc: "Low-latency market tick ingested from raw exchanges", icon: "cloud_download" },
                { step: "02", name: "STREAM", desc: "WebSocket streaming buffer and temporal normalization", icon: "stream" },
                { step: "03", name: "ANALYZE", desc: "RVI, MACD, RSI, and order flow telemetry calculations", icon: "analytics" },
                { step: "04", name: "INTERPRET", desc: "Multi-factor ML models score bullish/bearish conviction", icon: "psychology" },
                { step: "05", name: "VISUALIZE", desc: "High-density institutional trading terminal output", icon: "query_stats" }
              ].map((p, idx) => (
                <div key={idx} className="p-unit-base bg-surface border border-outline-variant/30 rounded-xl flex flex-col justify-between gap-unit-md hover:border-primary/50 transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-data-sm text-xs text-primary font-bold">{p.step}</span>
                    <span className="material-symbols-outlined text-[20px] text-on-surface-variant">{p.icon}</span>
                  </div>
                  <div>
                    <h3 className="font-headline-sm font-semibold text-on-surface">{p.name}</h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full bg-surface-container-lowest border-t border-outline-variant/30 py-unit-xl">
        <div className="max-w-[1400px] mx-auto px-grid-margin flex flex-col md:flex-row items-center justify-between gap-unit-md">
          <div className="flex items-center gap-unit-xs">
            <span className="material-symbols-outlined text-primary text-xl">query_stats</span>
            <span className="font-headline-sm font-semibold text-on-surface">QuantStream</span>
            <span className="font-body-sm text-on-surface-variant ml-2">© 2026 QuantStream Financial Intelligence. Phase 0 Architecture.</span>
          </div>
          <div className="flex items-center gap-unit-lg text-body-sm text-on-surface-variant">
            <button onClick={() => onNavigate('dashboard')} className="hover:text-on-surface transition-colors">Dashboard</button>
            <button onClick={() => onNavigate('markets')} className="hover:text-on-surface transition-colors">Markets</button>
            <button onClick={() => onNavigate('analysis')} className="hover:text-on-surface transition-colors">Analysis</button>
            <button onClick={() => onNavigate('login')} className="hover:text-on-surface transition-colors">Sign In</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
