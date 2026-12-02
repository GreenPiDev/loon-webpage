import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Yerel ağa aç: telefondan "Network" adresiyle bakılabilsin
    host: true,
  },
})
