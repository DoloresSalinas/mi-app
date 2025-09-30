import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate', // el SW se registra solo
      devOptions: {
        enabled: true, // para probar en modo dev
      },
      manifest: {
        name: 'Mi PWA',
        short_name: 'PWA',
        start_url: '/',
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#000000',
        icons: [
          {
            src: 'icons/grabadora.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: 'icons/grabadora.png',
            sizes: '512x512',
            type: 'image/png',
          },
        ],
      },
    }),
  ],
})
