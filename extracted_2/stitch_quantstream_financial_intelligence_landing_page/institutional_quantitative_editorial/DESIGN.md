---
name: Institutional Quantitative Editorial
colors:
  surface: '#faf8ff'
  surface-dim: '#d5d9ee'
  surface-bright: '#faf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f3ff'
  surface-container: '#eaedff'
  surface-container-high: '#e3e7fd'
  surface-container-highest: '#dee1f7'
  on-surface: '#161b2a'
  on-surface-variant: '#3d484d'
  inverse-surface: '#2b3040'
  inverse-on-surface: '#eef0ff'
  outline: '#6e797d'
  outline-variant: '#bdc8cd'
  surface-tint: '#00677d'
  primary: '#00657a'
  on-primary: '#ffffff'
  primary-container: '#007f9a'
  on-primary-container: '#fafdff'
  inverse-primary: '#65d4f5'
  secondary: '#585e6f'
  on-secondary: '#ffffff'
  secondary-container: '#dde2f7'
  on-secondary-container: '#5e6475'
  tertiary: '#006947'
  on-tertiary: '#ffffff'
  tertiary-container: '#00855b'
  on-tertiary-container: '#f5fff6'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#b3ebff'
  primary-fixed-dim: '#65d4f5'
  on-primary-fixed: '#001f27'
  on-primary-fixed-variant: '#004e5f'
  secondary-fixed: '#dde2f7'
  secondary-fixed-dim: '#c0c6da'
  on-secondary-fixed: '#151b2a'
  on-secondary-fixed-variant: '#414657'
  tertiary-fixed: '#6ffbbe'
  tertiary-fixed-dim: '#4edea3'
  on-tertiary-fixed: '#002113'
  on-tertiary-fixed-variant: '#005236'
  background: '#faf8ff'
  on-background: '#161b2a'
  surface-variant: '#dee1f7'
typography:
  display-xl:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.03em
  headline-lg:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.025em
  headline-md:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
    letterSpacing: -0.02em
  headline-sm:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: -0.015em
  body-lg:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 22px
    letterSpacing: -0.01em
  body-md:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
    letterSpacing: -0.005em
  body-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
    letterSpacing: 0em
  label-caps:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 14px
    letterSpacing: 0.06em
  mono-data-lg:
    fontFamily: JetBrains Mono
    fontSize: 16px
    fontWeight: '500'
    lineHeight: 22px
    letterSpacing: -0.02em
  mono-data-md:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 18px
    letterSpacing: -0.015em
  mono-data-sm:
    fontFamily: JetBrains Mono
    fontSize: 11px
    fontWeight: '400'
    lineHeight: 14px
    letterSpacing: 0em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit-2xs: 0.125rem
  unit-xs: 0.25rem
  unit-sm: 0.5rem
  unit-md: 0.75rem
  unit-base: 1rem
  unit-lg: 1.25rem
  unit-xl: 1.5rem
  unit-2xl: 2rem
  grid-margin: 1.5rem
  grid-gutter: 0.75rem
---

## Brand & Style

This design system establishes an ultra-premium, high-density quantitative intelligence interface. The aesthetic bridges the utilitarian rigor of institutional trading terminals with the spatial refinement and warmth of high-end financial editorial publishing. 

The emotional signature is disciplined, authoritative, and impeccably organized:
- **Tone:** Analytical precision, quiet luxury, institutional credibility.
- **Design Movement:** Modern Architectural Editorial with High-Density Utilitarianism. It rejects both the abrasive neon-on-black tropes of retail crypto terminals and the generic SaaS whiteout.
- **Surface Composition:** A foundation of warm ivory and tailored parchment creates low optical fatigue across intense 10-hour analytical sessions. Deep charcoal structures, precise micro-borders, razor-sharp edge treatments, and measured electric cyan highlights signify data velocity and computational focus.

## Colors

The palette uses a bespoke tactile-paper canvas grounded by deep nautical slate tones and precise market telemetry indicators.

### Canvas & Surface Hierarchy
- **Base Canvas (`#F7F5F0`):** Warm oyster cream. Anchors the viewport and reduces high-contrast eye strain.
- **Elevated Paper Surface (`#FFFFFF`):** High-clarity primary cards, active tables, and terminal modules.
- **Sub-surface Tonal Fill (`#EFECE6`):** Inset meters, header panels, and secondary metric groups.
- **Dark Inversion Slate (`#1E2433`):** High-impact executive summaries, code blocks, terminal prompts, and active market order books.

### Line & Structural Boundaries
- **Primary Grid Border (`#E4E0D7`):** Hairline separation for institutional tabular density without visual noise.
- **Subtle Surface Stroke (`#ECE9E1`):** Micro-dividers and structural column guides.
- **Emphasized Border (`#D3CEC3`):** Hover states, active perimeter selections, and focused container framing.

### Data & Status Semantics
- **Focus / Technical Accent (`#0099B8`):** Computational execution, selected states, telemetry markers, time-series scrubber handles.
- **Bullish / Yield Outperformance (`#10B981`):** Positive delta, buy-side volume, capital inflows.
- **Bearish / Drawdown Risk (`#EF4444`):** Negative delta, sell-side liquidation, systemic alerts.
- **Volatility Neutral (`#F59E0B`):** Delta zero, rebalancing stages, queued execution.

## Typography

Typography balances rapid scanning with long-form quantitative comprehension.

- **Primary Interface Font:** Inter is configured with tight tracking (`-0.01em` to `-0.03em`) on larger headers and display metrics to emulate the crispness of Swiss editorial typesetting.
- **Quantitative & Data Glyphs:** JetBrains Mono is enforced across all tabular figures, order pricing, algorithmic timestamps, deltas, and volatility matrices. It mandates `font-feature-settings: "tnum" 1, "zero" 1` to prevent jitter during real-time streaming data updates.
- **Section Headers & Metric Identifiers:** Rendered using `label-caps` in uppercase, paired with muted neutral slate tones (`#5F6676`) to establish clean content framing without dominating the data itself.

## Layout & Spacing

The layout is engineered for a baseline **1440px desktop workstation screen**, supporting continuous multi-pane monitoring.

### Structure & Layout Models
- **Master Framework:** Strict 12-column fluid-hybrid grid nested inside fixed 1440px containers (or 100% fluid viewports on multi-monitor trading configurations).
- **Spatial Rhythm:** Tight 4px base increment system (`unit-xs: 4px`, `unit-sm: 8px`, `unit-md: 12px`, `unit-base: 16px`). Compact spacing supports high-density analytical dashboards, while larger paddings (`unit-xl: 24px`) are reserved for macro portfolio overviews.
- **Multi-Panel Workspace Architecture:**
  - Left Primary Rail: 56px fixed-width icon navigation or 220px condensed taxonomy sidebar.
  - Core Center Canvas: 8-column primary analytical view (charts, order execution, depth visualizers).
  - Secondary Tactical Dock: 4-column contextual panel (order entry, streaming audit feed, correlation matrix).
- **Responsive Adaptability:** On viewports below 1200px, secondary docks collapse to contextual slide-out sheets; below 768px, modules stack vertically with table cell prioritizations enforced via scrollable x-axis containers.

## Elevation & Depth

Visual hierarchy is delivered via **layered structural planes and ultra-fine hairline boundaries**, avoiding heavy diffused drop shadows that degrade data legibility.

- **Tier 0 (Base Platform Canvas):** `#F7F5F0` flat canvas.
- **Tier 1 (Surface Containers & Paper Cards):** `#FFFFFF` bounded by a 1px solid stroke of `#E4E0D7`. Depth is reinforced with a micro-offset contact shadow: `box-shadow: 0 1px 2px rgba(17, 22, 37, 0.04)`.
- **Tier 2 (Popovers, Context Menus, and Active Palettes):** `#FFFFFF` paired with an elevated outer stroke `#D3CEC3` and crisp directional shadow: `box-shadow: 0 4px 12px rgba(17, 22, 37, 0.06), 0 1px 2px rgba(17, 22, 37, 0.03)`.
- **Tier 3 (Institutional Focus Cards):** `#1E2433` (deep slate navy) placed directly on the cream canvas to instantly draw visual hierarchy toward primary execution controls or live risk dials.

## Shapes

The design system employs a **disciplined, razor-sharp architectural geometry** (`roundedness: 1`). Soft curves are intentionally eliminated to preserve maximum screen real estate and align with technical charting motifs.

- **Micro Radii (`2px - 4px`):** Applied to badges, inputs, table cell indicators, and small action buttons.
- **Card & Frame Radii (`4px` maximum):** Terminal windows, tabular card perimeters, and modal dialogs maintain crisp, structured corners.
- **Internal Alignment:** Data cells and metric splitters feature square 0px internal seams, joined through continuous single-pixel border grids.

## Components

### Buttons & Interactive Controls
- **Primary Execution (Cyan):** Solid `#0099B8` fill, white `#FFFFFF` text, `border-radius: 3px`. Hover brings a 10% brightness increase; active state triggers a 1px downward translate.
- **Institutional Dark:** Solid `#1E2433` background with high-contrast `#F7F5F0` text for primary non-market commands (e.g., "Export Vector Model", "Deploy Strategy").
- **Secondary / Paper Action:** Solid `#FFFFFF` background, `#E4E0D7` hairline border, `#111625` text. On hover, background shifts to `#F7F5F0` with `#D3CEC3` border.
- **Density Tier:** Standard button heights are tightly constrained to `28px` (compact data-grid actions) and `34px` (standard workstation actions).

### Data Tables & Tabular Streams
- **Table Headers:** Background `#EFECE6`, height `28px`, uppercase typography `label-caps` in `#5F6676`.
- **Row Architecture:** Alternating or clean split rows with 1px bottom border (`#E4E0D7`), default height `32px` for dense modes, `40px` for standard.
- **Numerical Alignment:** Monospaced (`JetBrains Mono`), right-aligned with fixed tabular layout (`table-layout: fixed`). Color-coded delta indicators display with background pills (`rgba(16, 185, 129, 0.1)` for positive, `rgba(239, 68, 68, 0.1)` for negative).

### Cards & Module Containers
- **Cream/Paper Card:** Clean `#FFFFFF` fill with hairline `#E4E0D7` border. Header bars include a bottom border separator with integrated tab navigation.
- **Inverted Dark Slate Card:** Background `#1E2433`, internal borders `#2E374D`, typography inverted to neutral white and cream tones for priority charting panels.

### Form Inputs & Selectors
- **Input Fields:** `#FFFFFF` background, 1px solid `#E4E0D7` stroke, height `32px`, `font-size: 13px`. Focus transitions to a sharp 1px ring in `#0099B8`.
- **Segmented Quantitative Switchers:** Segmented container in `#EFECE6` with sliding active pill in `#FFFFFF` and crisp 1px stroke `#D3CEC3`.

### Status Badges & Chips
- **Micro Chips:** Monospaced text, height `18px`, padding `0 6px`, radius `2px`. Tone-on-tone semi-transparent backgrounds with matching solid text color (e.g., Bullish: `bg-[#10B981]/10`, `text-[#059669]`).