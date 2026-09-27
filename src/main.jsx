// ============================================================
// APPLICATION ENTRY POINT & REACT ROOT BOOTSTRAPPER
// Programming Concept: React 18 Concurrent Root API, DOM Selection, Strict Mode, Modular Architecture
//
// WHAT THIS FILE DOES:
// - Finds the single root DOM container element (`#root`) in the HTML document.
// - Initializes React's Concurrent Root Renderer (`ReactDOM.createRoot`).
// - Wraps the root `<App />` component inside `<React.StrictMode>` for development diagnostics.
// - Imports global Tailwind CSS styles and custom design system tokens (`./styles/index.css`).
// ============================================================

// Modular Programming (ES6 Module Imports): Bringing in dependencies
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './styles/index.css'

// DOM Selection & DOM Interaction: Retrieves the HTML container node by ID 'root'
const rootElement = document.getElementById('root');

// React 18 Concurrent Root API: Initializes the React application tree inside the host DOM node
const root = ReactDOM.createRoot(rootElement);

// Component Rendering & Strict Mode:
// `<React.StrictMode>` is a developer tool that highlights potential problems such as side effects,
// deprecated API usages, and unsafe lifecycle methods during development rendering.
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

