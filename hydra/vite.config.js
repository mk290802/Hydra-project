import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

//here we are configuring the frontend to the backend connection
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },
})