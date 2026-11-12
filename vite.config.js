import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig(({ mode }) => {
  const env = { ...process.env, ...loadEnv(mode, process.cwd(), '') }
  // Dirección pública de la landing, para las etiquetas de compartir del index.html
  // (og:image necesita la dirección completa). En Vercel se toma sola de su variable
  // VERCEL_PROJECT_PRODUCTION_URL; si hace falta otra, se fija con VITE_SITE_URL.
  const produccion = env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}` : ''
  const siteUrl = (env.VITE_SITE_URL || produccion).replace(/\/$/, '')

  return {
    plugins: [
      vue(),
      {
        name: 'zapp-direccion-publica',
        transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', siteUrl),
      },
    ],
    server: {
      watch: {
        usePolling: true,
        interval: 1000,
      },
    },
  }
})
