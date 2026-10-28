<template>
  <div class="audience-toggle" :class="`on-${variant}`" role="group" aria-label="Ver la página para">
    <button
      v-for="opt in options"
      :key="opt.value"
      type="button"
      :aria-pressed="audience === opt.value"
      :class="{ active: audience === opt.value }"
      @click="setAudience(opt.value)"
    >
      {{ opt.label }}
    </button>
  </div>
</template>

<script setup>
import { useAudience } from '../composables/useAudience'

// variant: 'dark' = sobre la barra azul · 'light' = sobre fondo claro
// (igual al selector de pestañas de la app)
defineProps({
  variant: { type: String, default: 'dark' },
})

const { audience, setAudience } = useAudience()

const options = [
  { value: 'clientes', label: 'Para clientes' },
  { value: 'profesionales', label: 'Para profesionales' },
]
</script>

<style scoped>
.audience-toggle {
  display: inline-flex;
  border-radius: 9999px;
  padding: 4px;
  gap: 2px;
}

.audience-toggle button {
  min-height: 36px;
  border: none;
  background: transparent;
  font-family: var(--font-text);
  font-size: 0.875rem;
  font-weight: 600;
  padding: 0.4rem 1rem;
  border-radius: 9999px;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 0.2s ease, color 0.2s ease;
}

/* Sobre la barra azul */
.on-dark {
  background: rgba(255, 255, 255, 0.14);
}

.on-dark button {
  color: rgba(255, 255, 255, 0.88);
}

.on-dark button:hover {
  color: var(--blanco);
}

.on-dark button.active {
  background: var(--blanco);
  color: var(--azul);
}

/* Sobre fondo claro */
.on-light {
  background: var(--blanco);
  border: 1px solid rgba(81, 131, 148, 0.15);
}

.on-light button {
  color: var(--azul-medio-dark);
}

.on-light button.active {
  background: var(--azul);
  color: var(--blanco);
}
</style>
