<template>
  <div class="audience-toggle" role="tablist" aria-label="Público objetivo">
    <button
      v-for="opt in options"
      :key="opt.value"
      role="tab"
      :aria-selected="audience === opt.value"
      :class="{ active: audience === opt.value }"
      @click="setAudience(opt.value)"
    >
      {{ opt.label }}
    </button>
  </div>
</template>

<script setup>
import { useAudience } from '../composables/useAudience'

const { audience, setAudience } = useAudience()

const options = [
  { value: 'clientes', label: 'Para clientes' },
  { value: 'profesionales', label: 'Para profesionales' },
]
</script>

<style scoped>
.audience-toggle {
  display: inline-flex;
  background: #dfe5ee;
  border-radius: 999px;
  padding: 4px;
  gap: 2px;
}

.audience-toggle button {
  border: none;
  background: transparent;
  font-family: var(--font-text);
  font-size: 0.8rem;
  font-weight: 600;
  color: #5b6675;
  padding: 0.45rem 0.95rem;
  border-radius: 999px;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 0.2s ease, color 0.2s ease, box-shadow 0.2s ease;
}

.audience-toggle button.active {
  background: #fff;
  color: var(--navy-deep);
  box-shadow: 0 2px 6px rgba(44, 58, 77, 0.18);
}
</style>
