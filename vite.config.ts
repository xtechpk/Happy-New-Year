import { VitePWA } from 'vite-plugin-pwa'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['happy-new-year-logo-enterprise.svg', 'robots.txt'],
      manifest: {
        name: 'Happy New Year 2027',
        short_name: 'New Year 2027',
        description: 'Personalized New Year wishes, countdown, and resolutions.',
        theme_color: '#17112f',
        background_color: '#17112f',
        display: 'standalone',
        start_url: '/',
        icons: [
          { src: '/happy-new-year-logo-enterprise.svg', sizes: '192x192', type: 'image/svg+xml' },
          { src: '/happy-new-year-logo-enterprise.svg', sizes: '512x512', type: 'image/svg+xml' },
        ],
      },
    }),
  ],
})
