import { computed } from 'vue'
import { CONTENT } from '../content'
import { useAudience } from './useAudience'

export function useContent(section) {
  const { audience } = useAudience()
  return {
    audience,
    content: computed(() => CONTENT[audience.value][section]),
  }
}
