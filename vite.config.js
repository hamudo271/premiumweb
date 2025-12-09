import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/premiumweb/',
  plugins: [react()],
  server: {
    port: 3000,
    open: true
  }
})

