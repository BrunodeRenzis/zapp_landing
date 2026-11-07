// Enlaces a la app. La dirección se configura con una variable de entorno
// (archivo .env.local o en el hosting), así no hay que tocar el código cuando
// esté publicada:
//
//   VITE_APP_URL=https://...    dirección de la app (PWA)
//
// La app no está en las tiendas. En Android se descarga el APK directo desde esta
// página; en iPhone el botón abre la app y desde ahí se instala (PWA). Sin
// VITE_APP_URL el botón de iPhone lleva a la zona de descarga de esta misma página.
const APP_URL = (import.meta.env.VITE_APP_URL || '').replace(/\/$/, '')
const FALLBACK = '#descargar'

export const LINKS = {
  registro: APP_URL ? `${APP_URL}/auth/register` : FALLBACK,
  ingresar: APP_URL ? `${APP_URL}/auth/login` : FALLBACK,
  instalar: APP_URL || FALLBACK,
  // APK de Android: es el archivo public/zapp.apk, que se sirve desde esta misma
  // página. Para publicar una versión nueva, reemplazá ese archivo.
  apk: `${import.meta.env.BASE_URL}zapp.apk`,
}

// Enlaces que salen de la landing se abren en otra pestaña
export const isExternal = (href) => /^https?:\/\//.test(href)
