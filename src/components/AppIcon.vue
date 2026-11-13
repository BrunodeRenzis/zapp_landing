<template>
  <img :src="src" alt="" :width="size" :height="size" />
</template>

<script setup>
import { computed } from 'vue'

// Íconos de línea, los mismos que usa la app. Cada uno es un archivo SVG en
// assets/imgs/iconos con el color ya puesto, con el nombre <ícono>-<color>.svg
// (por ejemplo plomeria-azul.svg). Trazos basados en Lucide (lucide.dev, licencia ISC).
const ICONOS = import.meta.glob('../assets/imgs/iconos/*.svg', { eager: true, import: 'default' })

const props = defineProps({
  name: { type: String, required: true },
  color: { type: String, default: 'azul' },
  size: { type: Number, default: 20 },
})

const src = computed(() => ICONOS[`../assets/imgs/iconos/${props.name}-${props.color}.svg`])
</script>
