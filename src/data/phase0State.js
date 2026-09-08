/**
 * QuantStream Phase 0 Centralized State & Data Contract
 * 
 * PURPOSE FOR FACULTY / INSTRUCTORS:
 * - This module isolates all market data models and initial application state for Phase 0.
 * - Real-time market pipelines (NSE/BSE WebSockets, Conviction ML algorithms, Live Stock APIs) 
 *   are NOT connected yet.
 * - Therefore, all market values, conviction scores, and pricing metrics explicitly evaluate 
 *   to `null` or standby constants.
 * - This prevents hardcoding fake prices or deceptive market values.
 */

// Global Phase 0 Pipeline Configuration
export const PHASE_0_CONFIG = {
  pipelineName: "QuantStream Market Engine",
  version: "Phase 0 (Standby)",
  statusBadgeText: "DATA PIPELINE IN PROGRESS",
  awaitingDataMessage: "Live market visualization will appear here once the data pipeline is connected.",
  emptyStateValue: "—",
  defaultConvictionText: "Awaiting Data",
};

// Market Overview Indices Placeholder State
export const INITIAL_INDICES = [
  { id: "nifty50", name: "NIFTY 50", symbol: "NIFTY 50", price: null, change: null, changePercent: null },
  { id: "sensex", name: "SENSEX", symbol: "SENSEX", price: null, change: null, changePercent: null },
  { id: "banknifty", name: "BANK NIFTY", symbol: "BANK NIFTY", price: null, change: null, changePercent: null },
  { id: "niftyfin", name: "NIFTY FIN SERVICE", symbol: "NIFTY FIN SERVICE", price: null, change: null, changePercent: null }
];

// Market Directory Stocks Placeholder State (Phase 0 Standby Directory)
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

// Technical Analysis & Signal Breakdown Standby State
export const INITIAL_ANALYSIS_STATE = {
  selectedAsset: "NIFTY 50",
  timeframe: "1D",
  convictionScore: null, // Expects 0 - 100 once ML model is attached
  trendAlignment: null,
  momentumWave: null,
  volumeLiquidity: null,
  signalsList: [] // Empty in Phase 0 until algorithmic signals stream in
};

// Watchlist Standby State
export const INITIAL_WATCHLIST_STATE = {
  activeCategory: "Primary Watchlist",
  totalSymbols: 0,
  avgConviction: null,
  bullishCount: 0,
  alertsActive: 0,
  symbols: [] // Empty watchlist state
};

// Smart Market Alerts Standby State
export const INITIAL_ALERTS_STATE = {
  rules: [],
  triggeredToday: 0,
  pendingPipelineCount: 0
};

// User Profile Phase 0 Initial State
export const INITIAL_USER_PROFILE = {
  fullName: "Phase 0 Developer / Institutional Analyst",
  email: "analyst@quantstream.io",
  role: "Quant Analyst",
  tier: "Institutional Pro (Phase 0)",
  dataPipelineConnection: "Standby / Initializing",
  joinedDate: "September 2026"
};
