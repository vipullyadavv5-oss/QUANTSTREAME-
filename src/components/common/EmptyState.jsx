// ============================================================
// REUSABLE EMPTY STATE STANDBY CONTAINER COMPONENT
// Programming Concept: Component Abstraction, Props Destructuring, Default Parameters, 
//                      Short-Circuit Conditional Rendering, Event Listener Delegation
//
// WHAT THIS FILE DOES:
// - Renders a standardized standby/placeholder UI container when data streams are unpopulated.
// - Used across charts, empty watchlist tables, empty alert rule feeds, and signal feeds.
// - Optionally renders an action button when `actionLabel` and `onAction` props are passed.
// ============================================================

import React from 'react';

/**
 * Reusable Functional Component: EmptyState
 * Concept: UI Design System Abstraction & Reusability
 * 
 * Props Destructuring with Default Parameters:
 * - `icon`: Default Material Symbol icon name ("radar").
 * - `title`: Default headline string.
 * - `description`: Default body descriptive copy.
 * - `actionLabel`: Optional button text (defaults to null).
 * - `onAction`: Optional event callback function (defaults to null).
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
      {/* Dynamic Icon Container: Interpolates Material Symbol icon name from props */}
      <div className="w-12 h-12 rounded-full bg-primary-fixed/30 flex items-center justify-center text-primary mb-unit-sm shadow-xs">
        <span className="material-symbols-outlined text-[24px]">{icon}</span>
      </div>
      
      {/* Title & Description Prop Rendering */}
      <h4 className="font-headline-sm text-headline-sm text-on-surface font-semibold mb-1">
        {title}
      </h4>
      <p className="font-body-sm text-body-sm text-on-surface-variant max-w-sm">
        {description}
      </p>

      {/* 
        Short-Circuit Conditional Rendering (&&):
        The action button is rendered ONLY when `actionLabel` prop evaluates to truthy (non-null).
        Event Handling: `onClick={onAction}` delegates execution to parent handler function when clicked.
      */}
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

