import React from 'react';

/**
 * Reusable Status Badge Component
 * 
 * PURPOSE FOR FACULTY / INSTRUCTORS:
 * - Renders consistent operational status badges across tables, cards, and headers.
 * - Standardizes Phase 0 standby labels ("Awaiting Data", "Pipeline Standby", "Bullish", "Bearish", "Neutral").
 */
export default function StatusBadge({ type = "standby", label = "Awaiting Data", size = "sm" }) {
  const stylesMap = {
    standby: "bg-surface-container-low text-on-surface-variant border-outline-variant/40",
    pipeline: "bg-primary-fixed/40 text-on-primary-fixed-variant border-primary-fixed",
    bullish: "bg-tertiary-container/20 text-tertiary border-tertiary-container/30",
    bearish: "bg-error-container/30 text-error border-error-container/40",
    neutral: "bg-secondary-container/40 text-secondary border-secondary-container/50",
  };

  const currentStyle = stylesMap[type] || stylesMap.standby;
  const paddingStyle = size === "xs" ? "px-1.5 py-0.5 text-[10px]" : "px-unit-sm py-0.5 text-mono-data-sm";

  return (
    <span className={`inline-flex items-center gap-1 font-mono-data-sm rounded border font-medium ${currentStyle} ${paddingStyle}`}>
      {type === "pipeline" && <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>}
      {label}
    </span>
  );
}
