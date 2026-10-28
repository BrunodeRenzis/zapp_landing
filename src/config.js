// Enlaces a la app. La dirección se configura con una variable de entorno
// (archivo .env.local o en el hosting), así no hay que tocar el código cuando
// esté publicada:
//
//   VITE_APP_URL=https://...    dirección de la app (PWA)
//
// La app no está en las tiendas: los botones de descarga abren la app y desde
// ahí se instala en el celular (PWA). Sin VITE_APP_URL los botones llevan a la
// zona de descarga de esta misma página.
const APP_URL = (import.meta.env.VITE_APP_URL || '').replace(/\/$/, '')
const FALLBACK = '#descargar'

export const LINKS = {
  registro: APP_URL ? `${APP_URL}/register` : FALLBACK,
  ingresar: APP_URL ? `${APP_URL}/login` : FALLBACK,
  instalar: APP_URL || FALLBACK,
}

// Enlaces que salen de la landing se abren en otra pestaña
export const isExternal = (href) => /^https?:\/\//.test(href)
