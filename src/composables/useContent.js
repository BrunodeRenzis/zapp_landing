import { computed } from 'vue'
import { CONTENT } from '../content'
import { useAudience } from './useAudience'

// Textos de la sección pedida para el público elegido
export function useContent(section) {
  const { audience } = useAudience()
  return {
    audience,
    content: computed(() => CONTENT[audience.value][section]),
  }
}
