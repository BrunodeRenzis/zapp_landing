import { ref, readonly } from 'vue'

/**
 * Público objetivo de la landing ("Para clientes" / "Para profesionales").
 *
 * Es un ref a nivel de módulo: todos los componentes comparten el mismo
 * estado y cada sección muestra su contenido según `audience` (ver
 * src/content.js). Se guarda en la URL (?para=profesionales) para poder
 * compartir el link directo a la versión para profesionales.
 */

export const AUDIENCES = ['clientes', 'profesionales']

const fromUrl = () => {
  const value = new URLSearchParams(window.location.search).get('para')
  return AUDIENCES.includes(value) ? value : 'clientes'
}

const audience = ref(fromUrl())

function setAudience(value) {
  if (!AUDIENCES.includes(value) || value === audience.value) return
  audience.value = value
  const url = new URL(window.location.href)
  if (value === 'clientes') url.searchParams.delete('para')
  else url.searchParams.set('para', value)
  window.history.replaceState(null, '', url)
}

export function useAudience() {
  return {
    audience: readonly(audience),
    setAudience,
  }
}
