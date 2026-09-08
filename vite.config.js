import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite configuration for QuantStream Phase 0 Terminal UI
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true
  }
})
