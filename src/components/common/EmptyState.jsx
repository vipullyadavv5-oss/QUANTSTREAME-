import React from 'react';

/**
 * Reusable Empty State Component
 * 
 * PURPOSE FOR FACULTY / INSTRUCTORS:
 * - Provides a visual standby container for modules awaiting real-time data streaming.
 * - Used across charts, watchlist tables, alerts feeds, and signal summaries in Phase 0.
 */
export default function EmptyState({ 
  icon = "radar", 
  title = "Awaiting Market Data", 
  description = "Live market visualization will appear here once the data pipeline is connected.",
  actionLabel = null,
  onAction = null
}) {
  return (
    <div className="relative w-full py-unit-2xl px-unit-lg rounded-xl bg-surface-container-low/40 border border-outline-variant/30 flex flex-col items-center justify-center text-center my-unit-sm">
      <div className="w-12 h-12 rounded-full bg-primary-fixed/30 flex items-center justify-center text-primary mb-unit-sm shadow-xs">
        <span className="material-symbols-outlined text-[24px]">{icon}</span>
      </div>
      <h4 className="font-headline-sm text-headline-sm text-on-surface font-semibold mb-1">
        {title}
      </h4>
      <p className="font-body-sm text-body-sm text-on-surface-variant max-w-sm">
        {description}
      </p>
      {actionLabel && (
        <button
          onClick={onAction}
          className="mt-unit-md px-unit-md py-1.5 bg-primary text-on-primary font-body-sm text-body-sm font-medium rounded-lg hover:bg-primary-dark transition-colors shadow-xs"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
