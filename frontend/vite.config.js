import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/login': 'http://localhost:8080',
      '/register': 'http://localhost:8080',
      '/user': 'http://localhost:8080',
      '/portfolio': 'http://localhost:8080',
      '/assets': 'http://localhost:8080',
    }
  }
})
