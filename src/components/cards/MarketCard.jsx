import React from 'react';

/**
 * Reusable Market Index Summary Card Component
 * 
 * PURPOSE FOR FACULTY / INSTRUCTORS:
 * - Displays individual market index status (NIFTY 50, SENSEX, BANK NIFTY, NIFTY FIN SERVICE).
 * - Enforces Phase 0 standby formatting: displays "—" for price and change when data is null.
 * - Embeds dotted neutral baseline SVG sparklines representing pipeline readiness.
 */
export default function MarketCard({ symbol, price = null, change = null }) {
  // Format null market price to Phase 0 placeholder "—"
  const formattedPrice = price !== null ? price : "—";
  const formattedChange = change !== null ? change : "—";

  return (
    <div className="bg-surface-container-lowest rounded-xl p-unit-base border border-outline-variant/30 shadow-xs hover:shadow-md transition-all flex flex-col justify-between h-32">
      <div className="flex items-start justify-between">
        <span className="font-headline-sm text-headline-sm text-on-surface font-semibold tracking-tight">
          {symbol}
        </span>
        <span className="font-mono-data-sm text-[10px] text-on-surface-variant bg-surface-container-low px-unit-xs py-0.5 rounded">
          NSE/BSE
        </span>
      </div>

      <div className="flex items-end justify-between mt-auto">
        <div>
          <div className="font-mono-data-lg text-mono-data-lg text-on-surface tracking-tight font-semibold">
            {formattedPrice}
          </div>
          <div className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1">
            <span>Change:</span>
            <span className="font-mono-data-sm text-mono-data-sm font-medium">
              {formattedChange}
            </span>
          </div>
        </div>

        {/* Phase 0 Standby SVG Baseline Sparkline */}
        <div className="w-24 h-9">
          <svg className="w-full h-full text-outline-variant/60" fill="none" viewBox="0 0 100 36">
            <path 
              d="M0 22 L20 24 L45 19 L70 21 L100 20" 
              stroke="currentColor" 
              strokeWidth="1.75" 
              strokeDasharray="2 3" 
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
