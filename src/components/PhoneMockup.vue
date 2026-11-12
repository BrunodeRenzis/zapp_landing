<template>
  <div class="phone" role="img" :aria-label="alt">
    <span class="phone-notch" aria-hidden="true"></span>
    <!-- Pantalla real de la app en HTML, achicada al tamaño del celular -->
    <div class="phone-screen" aria-hidden="true" inert>
      <div class="phone-scale">
        <component :is="screen" />
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  screen: { type: Object, required: true },
  alt: { type: String, required: true },
})
</script>

<style scoped>
/* La pantalla de la app mide 390 × 844 y se muestra a 280 de ancho */
.phone {
  --ancho-pantalla: 280px;
  --escala: 0.718;  /* 280 / 390 */
  position: relative;
  width: calc(var(--ancho-pantalla) + 20px);
  padding: 10px;
  border-radius: 46px;
  background: var(--dark);
  box-shadow:
    0 30px 60px rgba(30, 42, 53, 0.25),
    inset 0 0 0 2px rgba(255, 255, 255, 0.08);
}

.phone-screen {
  width: var(--ancho-pantalla);
  /* En celular el hero va centrado: la pantalla de la app sigue alineada como en la app */
  text-align: left;
  height: calc(844px * var(--escala));
  overflow: hidden;
  border-radius: 36px;
  background: var(--crema);
}

.phone-scale {
  width: 390px;
  height: 844px;
  transform: scale(var(--escala));
  transform-origin: top left;
}

.phone-notch {
  position: absolute;
  z-index: 1;
  top: 10px;
  left: 50%;
  width: 92px;
  height: 20px;
  transform: translateX(-50%);
  border-radius: 0 0 14px 14px;
  background: var(--dark);
}
</style>
