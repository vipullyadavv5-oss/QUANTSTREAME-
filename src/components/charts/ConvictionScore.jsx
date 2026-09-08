import React from 'react';

/**
 * Reusable Algorithmic Conviction Score Gauge Component
 * 
 * PURPOSE FOR FACULTY / INSTRUCTORS:
 * - Visualizes the QuantStream proprietary quantitative conviction score (0-100 scale).
 * - Multi-factor signals (Trend Alignment, Momentum Wave, Volume Liquidity) feed into this score.
 * - In Phase 0, displays "— / 100" and "Awaiting Data" badge while ML scoring pipeline initializes.
 */
export default function ConvictionScore({ score = null, status = "Awaiting Data" }) {
  const displayScore = score !== null ? score : "—";

  return (
    <div className="bg-surface-container-lowest rounded-xl p-unit-base border border-outline-variant/30 shadow-xs flex flex-col justify-between h-full">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between pb-unit-sm border-b border-outline-variant/20 mb-unit-sm">
          <div className="flex items-center gap-unit-xs">
            <h3 className="font-headline-md text-headline-md text-on-surface font-semibold">
              Conviction Score
            </h3>
            <span 
              className="material-symbols-outlined text-[16px] text-on-surface-variant cursor-help" 
              title="Algorithmic score (0-100) synthesizing technical indicators, momentum, and liquidity signals."
            >
              info
            </span>
          </div>
          <span className="font-mono-data-sm text-[11px] text-on-surface-variant bg-surface-container-low px-unit-xs py-0.5 rounded">
            ML Model v0
          </span>
        </div>

        {/* Arc Gauge Visualizer Placeholder */}
        <div className="relative flex flex-col items-center justify-center pt-unit-md pb-unit-sm">
          <div className="relative w-48 h-36 flex items-center justify-center">
            <svg className="w-48 h-28 absolute top-0" viewBox="0 0 200 110">
              <path 
                className="text-surface-container" 
                d="M 20 100 A 80 80 0 0 1 180 100" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="12" 
                strokeLinecap="round" 
              />
              <path 
                className="text-primary-fixed-dim/70" 
                d="M 20 100 A 80 80 0 0 1 180 100" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="12" 
                strokeDasharray="4 8" 
                strokeLinecap="round" 
              />
            </svg>
            <div className="absolute bottom-2 flex flex-col items-center text-center">
              <span className="font-display-xl text-display-xl text-on-surface font-semibold font-mono tracking-tight">
                {displayScore} / 100
              </span>
              <span className="bg-surface-container-low text-on-surface-variant font-mono text-[11px] px-unit-sm py-0.5 rounded mt-1 font-medium border border-outline-variant/30">
                {status}
              </span>
            </div>
          </div>
          <div className="w-full flex justify-between px-unit-xl text-on-surface-variant font-mono text-[11px] mt-1">
            <span>0 (BEAR)</span>
            <span>50</span>
            <span>100 (BULL)</span>
          </div>
        </div>

        {/* Sub-factor Pipeline Indicators */}
        <div className="flex flex-col gap-unit-sm mt-unit-base">
          <div className="flex items-center justify-between p-unit-sm bg-surface-container-low/50 rounded-lg">
            <div className="flex items-center gap-unit-sm">
              <span className="w-2 h-2 rounded-full bg-secondary"></span>
              <span className="font-body-sm text-body-sm text-on-surface font-medium">Trend Alignment</span>
            </div>
            <span className="font-mono text-mono-data-sm text-on-surface-variant font-medium">—</span>
          </div>
          <div className="flex items-center justify-between p-unit-sm bg-surface-container-low/50 rounded-lg">
            <div className="flex items-center gap-unit-sm">
              <span className="w-2 h-2 rounded-full bg-secondary"></span>
              <span className="font-body-sm text-body-sm text-on-surface font-medium">Momentum Wave</span>
            </div>
            <span className="font-mono text-mono-data-sm text-on-surface-variant font-medium">—</span>
          </div>
          <div className="flex items-center justify-between p-unit-sm bg-surface-container-low/50 rounded-lg">
            <div className="flex items-center gap-unit-sm">
              <span className="w-2 h-2 rounded-full bg-secondary"></span>
              <span className="font-body-sm text-body-sm text-on-surface font-medium">Volume Liquidity</span>
            </div>
            <span className="font-mono text-mono-data-sm text-on-surface-variant font-medium">—</span>
          </div>
        </div>
      </div>
    </div>
  );
}
