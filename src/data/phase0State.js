// ============================================================
// CENTRALIZED STATE & DATA CONTRACT MODEL
// Programming Concept: Data Abstraction, Modularity, Data Structures (Objects & Arrays), 
//                      Primitive Null Types, Schema Contracts, ES6 Named Exports
//
// WHAT THIS FILE DOES:
// - Isolates initial application data models and state contracts in a single module.
// - Enforces Phase 0 data discipline: explicitly initializes quantitative metrics to `null` 
//   to prevent hardcoding fake prices prior to WebSocket API pipeline connection.
// - Exports constant data structures used across multiple pages and components.
// ============================================================

// Object Data Structure & Named Export:
// Concept: Constants & Config Object (Encapsulates key-value pairs for global pipeline settings)
export const PHASE_0_CONFIG = {
  pipelineName: "QuantStream Market Engine",
  version: "Phase 0 (Standby)",
  statusBadgeText: "DATA PIPELINE IN PROGRESS",
  awaitingDataMessage: "Live market visualization will appear here once the data pipeline is connected.",
  emptyStateValue: "—",
  defaultConvictionText: "Awaiting Data",
};

// Array of Objects Data Structure:
// Concept: Data Schema Contract for major market indices (NIFTY 50, SENSEX, BANK NIFTY, NIFTY FIN SERVICE).
// Primitive `null` Values: Used intentionally to indicate unpopulated/standby state for price and change metrics.
export const INITIAL_INDICES = [
  { id: "nifty50", name: "NIFTY 50", symbol: "NIFTY 50", price: null, change: null, changePercent: null },
  { id: "sensex", name: "SENSEX", symbol: "SENSEX", price: null, change: null, changePercent: null },
  { id: "banknifty", name: "BANK NIFTY", symbol: "BANK NIFTY", price: null, change: null, changePercent: null },
  { id: "niftyfin", name: "NIFTY FIN SERVICE", symbol: "NIFTY FIN SERVICE", price: null, change: null, changePercent: null }
];

// Array of Objects Data Structure (Market Directory):
// Concept: List structure storing stock record objects with sector, symbol, volume, and conviction properties.
export const INITIAL_MARKET_DIRECTORY = [
  { symbol: "RELIANCE", name: "Reliance Industries Ltd", sector: "Energy & Petrochemicals", price: null, change: null, volume: null, convictionScore: null, signal: "Awaiting Stream" },
  { symbol: "TCS", name: "Tata Consultancy Services", sector: "Information Technology", price: null, change: null, volume: null, convictionScore: null, signal: "Awaiting Stream" },
  { symbol: "HDFCBANK", name: "HDFC Bank Ltd", sector: "Financial Services", price: null, change: null, volume: null, convictionScore: null, signal: "Awaiting Stream" },
  { symbol: "INFY", name: "Infosys Limited", sector: "Information Technology", price: null, change: null, volume: null, convictionScore: null, signal: "Awaiting Stream" },
  { symbol: "ICICIBANK", name: "ICICI Bank Ltd", sector: "Financial Services", price: null, change: null, volume: null, convictionScore: null, signal: "Awaiting Stream" },
  { symbol: "BHARTIARTL", name: "Bharti Airtel Ltd", sector: "Telecommunications", price: null, change: null, volume: null, convictionScore: null, signal: "Awaiting Stream" },
  { symbol: "ITC", name: "ITC Limited", sector: "Consumer Goods", price: null, change: null, volume: null, convictionScore: null, signal: "Awaiting Stream" },
  { symbol: "SBIN", name: "State Bank of India", sector: "Banking & Public Sector", price: null, change: null, volume: null, convictionScore: null, signal: "Awaiting Stream" }
];

// Nested Object State (Technical Analysis Model):
// Concept: State schema representing active technical indicators, asset focus, and empty signal feeds.
export const INITIAL_ANALYSIS_STATE = {
  selectedAsset: "NIFTY 50",
  timeframe: "1D",
  convictionScore: null, // Expects numeric value 0 - 100 once ML quantitative scoring model activates
  trendAlignment: null,
  momentumWave: null,
  volumeLiquidity: null,
  signalsList: [] // Empty Array Data Structure: Awaits incoming algorithmic signal streams
};

// Object Data Structure (Watchlist Overview Model):
// Concept: Structured state object tracking portfolio summary metrics.
export const INITIAL_WATCHLIST_STATE = {
  activeCategory: "Primary Watchlist",
  totalSymbols: 0,
  avgConviction: null,
  bullishCount: 0,
  alertsActive: 0,
  symbols: [] // Empty array state for watchlist symbols
};

// Object Data Structure (Smart Alerts Model):
// Concept: State object storing trigger rules and notification counters.
export const INITIAL_ALERTS_STATE = {
  rules: [],
  triggeredToday: 0,
  pendingPipelineCount: 0
};

// Object Data Structure (User Profile Model):
// Concept: User Identity Contract storing analyst credentials, access tier, and subscription metadata.
export const INITIAL_USER_PROFILE = {
  fullName: "Phase 0 Developer / Institutional Analyst",
  email: "analyst@quantstream.io",
  role: "Quant Analyst",
  tier: "Institutional Pro (Phase 0)",
  dataPipelineConnection: "Standby / Initializing",
  joinedDate: "September 2026"
};

