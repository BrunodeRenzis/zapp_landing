const APP_URL = (import.meta.env.VITE_APP_URL || '').replace(/\/$/, '')
const FALLBACK = '#descargar'
const enApp = (ruta) => (APP_URL ? `${APP_URL}${ruta}` : FALLBACK)

export const LINKS = {
  publicar: enApp('/auth/register?role=client&redirect=/client/jobs/create'),
  crearPerfil: enApp('/auth/register?role=professional'),
  ingresar: enApp('/auth/login'),
  instalar: enApp('/install'),
  apk: `${import.meta.env.BASE_URL}zapp.apk`,
}

export const isExternal = (href) => /^https?:\/\//.test(href)
