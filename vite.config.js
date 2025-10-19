import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
    // ✅ allow ngrok hosts
    allowedHosts: [
      'unendorsed-alva-sarcophagous.ngrok-free.dev', // your current URL
      /.*\.ngrok-free\.app$/,                         // future random URLs
      /.*\.ngrok-free\.dev$/,                         // future random URLs
    ],
    // (optional) smoother HMR over https tunnel:
    hmr: {
      clientPort: 443,
      host: 'unendorsed-alva-sarcophagous.ngrok-free.dev',
    },
  },
})
