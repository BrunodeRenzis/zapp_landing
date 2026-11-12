<template>
  <section class="stats-band" aria-label="Zapp en números">
    <ul class="container stats-inner">
      <li v-for="stat in STATS" :key="stat.label" class="stat">
        <strong>{{ stat.value }}</strong>
        <span>{{ stat.label }}</span>
      </li>
    </ul>
  </section>
</template>

<script setup>
import { STATS } from '../content'
</script>

<style scoped>
.stats-band {
  position: relative;
  width: 100%;
  background: var(--azul);
  overflow: hidden;
}

/* Trama de la marca (hexágono del logo) muy suave, como en el diseño */
.stats-band::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: url('../assets/imgs/fondos/hex.png');
  background-size: 32px 44px;
  opacity: 0.1;
  pointer-events: none;
}

.stats-inner {
  position: relative;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
  padding-top: 36px;
  padding-bottom: 36px;
}

.stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 0.2rem;
}

.stat strong {
  font-family: var(--font-title);
  font-size: clamp(1.6rem, 1.2rem + 1vw, 2rem);
  color: var(--blanco);
  line-height: 1.1;
}

.stat span {
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.85);
}

@media (max-width: 720px) {
  .stats-inner {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.75rem 1rem;
  }
}
</style>
