<template>
  <img :src="src" alt="" :width="size" :height="size" />
</template>

<script setup>
import { computed } from 'vue'

const ICONOS = import.meta.glob('../assets/imgs/iconos/*.svg', { eager: true, import: 'default' })

const props = defineProps({
  name: { type: String, required: true },
  color: { type: String, default: 'azul' },
  size: { type: Number, default: 20 },
})

const src = computed(() => ICONOS[`../assets/imgs/iconos/${props.name}-${props.color}.svg`])
</script>
