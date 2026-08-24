import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
    cors: true,
    headers: {
      'Content-Security-Policy':
        "frame-ancestors 'self' https://app.storyblok.com https://*.storyblok.com https://plugin-os.storyblok.com",
    },
  },
})
