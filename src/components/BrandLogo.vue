<template>
  <span class="brand-logo">
    <img :src="logo" alt="" :style="{ height: `${size}px` }" />
    <span class="brand-name" :style="{ fontSize: `${size * 0.8}px` }">Zapp</span>
  </span>
</template>

<script setup>
// Logo de la app (mismo SVG que zapp-pwa/src/assets/logo.svg) + nombre
import logo from '../assets/imgs/logo/logo-zapp.svg'

defineProps({
  size: { type: Number, default: 34 },
})
</script>

<style scoped>
.brand-logo {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.brand-logo img {
  width: auto;
}

.brand-name {
  font-family: var(--font-title);
  font-weight: 700;
  line-height: 1;
  color: var(--blanco);
}
</style>
