import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const mailpitProxy = {
  target: 'http://127.0.0.1:54324',
  changeOrigin: true,
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/mailpit': {
        ...mailpitProxy,
        rewrite: (path) => path.replace(/^\/mailpit/, ''),
      },
      '/api': mailpitProxy,
      '/dist': mailpitProxy,
      '/favicon.svg': mailpitProxy,
      '/supabase': {
        target: 'http://127.0.0.1:54321',
        changeOrigin: true,
        ws: true,
        rewrite: (path) => path.replace(/^\/supabase/, ''),
      },
    },
  },
})
