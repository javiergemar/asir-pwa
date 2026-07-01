import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

// ⚠️  Cambia 'asir-pwa' por el nombre exacto de tu repositorio en GitHub
const REPO_NAME = 'asir-pwa'

export default defineConfig({
  // ── GitHub Pages: sirve desde https://<usuario>.github.io/<REPO_NAME>/
  base: `/${REPO_NAME}/`,
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'icons/*.png'],
      manifest: {
        name: 'ASIR Academy - Aprende ASIR',
        short_name: 'ASIR Academy',
        description: 'Aprende el currículo ASIR con flashcards y quizzes gamificados',
        theme_color: '#6C63FF',
        background_color: '#0F0F23',
        display: 'standalone',
        orientation: 'portrait',
        start_url: '/',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,json}']
      }
    })
  ],
})
