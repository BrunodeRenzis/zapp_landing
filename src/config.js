// Enlaces a la app. La dirección se configura con una variable de entorno
// (archivo .env.local o en el hosting), así no hay que tocar el código cuando
// esté publicada:
//
//   VITE_APP_URL=https://...    dirección de la app (PWA)
//
// La app no está en las tiendas. En Android se descarga el APK directo desde esta
// página; el botón de iPhone abre la pantalla "Instalá la aplicación" de la app (/install),
// que la instala como PWA (también en Android y en la computadora). Sin
// VITE_APP_URL estos botones llevan a la zona de descarga de esta misma página.
const APP_URL = (import.meta.env.VITE_APP_URL || '').replace(/\/$/, '')
const FALLBACK = '#descargar'
const enApp = (ruta) => (APP_URL ? `${APP_URL}${ruta}` : FALLBACK)

export const LINKS = {
  // Registro con el tipo de cuenta ya elegido. El del cliente, al terminar, abre
  // el formulario para publicar el trabajo
  publicar: enApp('/auth/register?role=client&redirect=/client/jobs/create'),
  crearPerfil: enApp('/auth/register?role=professional'),
  ingresar: enApp('/auth/login'),
  instalar: enApp('/install'),
  // APK de Android: es el archivo public/zapp.apk, que se sirve desde esta misma
  // página. Para publicar una versión nueva, reemplazá ese archivo.
  apk: `${import.meta.env.BASE_URL}zapp.apk`,
}

// Enlaces que salen de la landing se abren en otra pestaña
export const isExternal = (href) => /^https?:\/\//.test(href)
