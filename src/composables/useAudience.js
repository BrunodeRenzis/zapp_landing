import { ref, readonly } from 'vue'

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
