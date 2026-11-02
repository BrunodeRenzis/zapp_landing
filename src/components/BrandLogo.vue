<template>
  <img class="brand-logo" :src="claro ? logoClaro : logo" alt="" :style="{ height: `${size}px` }" />
</template>

<script setup>
// Logo de Zapp con las letras. La versión clara es para fondos muy oscuros,
// donde la pata y las letras negras no se verían.
import logo from '../assets/imgs/logo/logo-zapp-titulo.svg'
import logoClaro from '../assets/imgs/logo/logo-zapp-titulo-blanco.svg'

defineProps({
  size: { type: Number, default: 34 },
  claro: { type: Boolean, default: false },
})
</script>

<style scoped>
.brand-logo {
  display: block;
  width: auto;
}
</style>
