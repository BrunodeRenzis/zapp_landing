import { ref, readonly } from 'vue'

/**
 * Estado global del público objetivo de la landing.
 *
 * Hoy el toggle "Para clientes / Para profesionales" solo cambia este estado
 * (no cambia el contenido todavía), pero queda centralizado acá para que, a
 * futuro, cualquier componente pueda leer `audience` y mostrar copy/CTAs
 * distintos según el público. Por ejemplo:
 *
 *   const { audience } = useAudience()
 *   const titulo = computed(() => audience.value === 'profesionales' ? '...' : '...')
 *
 * Al ser un ref a nivel de módulo, el estado es un singleton compartido por
 * todos los componentes que importen este composable.
 */

export const AUDIENCES = ['clientes', 'profesionales']

const audience = ref('clientes')

function setAudience(value) {
  if (AUDIENCES.includes(value)) {
    audience.value = value
  }
}

export function useAudience() {
  return {
    audience: readonly(audience),
    setAudience,
  }
}
