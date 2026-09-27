// ============================================================
// REUSABLE STATUS BADGE UI COMPONENT
// Programming Concept: Component-Based Architecture, Props Destructuring, Default Parameters, 
//                      Object Dictionary Lookup, Conditional Evaluation, String Interpolation
//
// WHAT THIS FILE DOES:
// - Renders a standardized status pill ("Awaiting Data", "Pipeline Standby", "Bullish", etc.).
// - Accepts props for `type`, `label`, and `size` with default fallback parameters.
// - Uses a CSS style lookup map object to dynamically resolve visual styling classes.
// ============================================================

import React from 'react';

/**
 * Reusable Functional Component: StatusBadge
 * Concept: Encapsulation & Pure UI Component Functions
 * 
 * Props Destructuring & Default Parameter Values:
 * - `type`: Defaults to "standby" if omitted by caller.
 * - `label`: Defaults to "Awaiting Data" string.
 * - `size`: Defaults to "sm".
 */
export default function StatusBadge({ type = "standby", label = "Awaiting Data", size = "sm" }) {
  // Object Lookup Table (Dictionary Data Structure):
  // Maps status types to Tailwind CSS class strings for visual encapsulation.
  const stylesMap = {
    standby: "bg-surface-container-low text-on-surface-variant border-outline-variant/40",
    pipeline: "bg-primary-fixed/40 text-on-primary-fixed-variant border-primary-fixed",
    bullish: "bg-tertiary-container/20 text-tertiary border-tertiary-container/30",
    bearish: "bg-error-container/30 text-error border-error-container/40",
    neutral: "bg-secondary-container/40 text-secondary border-secondary-container/50",
  };

  // Expression Evaluation & Logical OR Fallback:
  // Dynamically retrieves CSS classes from `stylesMap`. If `type` key is invalid, falls back to `standby`.
  const currentStyle = stylesMap[type] || stylesMap.standby;

  // Ternary Conditional Operator:
  // Evaluates `size` prop to assign compact vs standard padding styles.
  const paddingStyle = size === "xs" ? "px-1.5 py-0.5 text-[10px]" : "px-unit-sm py-0.5 text-mono-data-sm";

  return (
    // Template Literal String Interpolation (${...}): Dynamically merges resolved CSS class strings
    <span className={`inline-flex items-center gap-1 font-mono-data-sm rounded border font-medium ${currentStyle} ${paddingStyle}`}>
      {/* Short-Circuit Evaluation Operator (&&): Renders animated indicator dot ONLY if type is 'pipeline' */}
      {type === "pipeline" && <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>}
      {label}
    </span>
  );
}

