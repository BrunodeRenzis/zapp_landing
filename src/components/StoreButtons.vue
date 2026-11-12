<template>
  <div class="store-buttons">
    <a :href="LINKS.instalar" class="store-btn store-btn-apple" v-bind="externalAttrs(LINKS.instalar)">
      <svg aria-hidden="true" viewBox="0 0 384 512" class="store-icon"><path fill="currentColor" :d="APPLE" /></svg>
      <span class="store-text">
        <span class="store-small">Descargala en</span>
        <span class="store-big">App Store</span>
      </span>
    </a>
    <!-- Android: descarga directa del APK (la app todavía no está en Google Play) -->
    <a :href="LINKS.apk" class="store-btn" download="zapp.apk">
      <svg aria-hidden="true" viewBox="0 0 24 24" class="store-icon" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m0 0-4.5-4.5M12 15l4.5-4.5M4 20h16" /></svg>
      <span class="store-text">
        <span class="store-small">Descargá el APK para</span>
        <span class="store-big">Android</span>
      </span>
    </a>
  </div>
</template>

<script setup>
import { LINKS, isExternal } from '../config'

// El de Apple abre la app para instalarla desde el navegador (PWA); el de Android
// descarga el APK. Logo de Apple en vectores: Font Awesome Free 6.5.1, CC BY 4.0.
const APPLE = 'M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z'

const externalAttrs = (href) => (isExternal(href) ? { target: '_blank', rel: 'noopener' } : {})
</script>

<style scoped>
/* Columnas iguales: los dos botones toman el ancho del más largo */
.store-buttons {
  display: inline-grid;
  grid-auto-flow: column;
  grid-auto-columns: 1fr;
  gap: 0.75rem;
}

@media (max-width: 560px) {
  .store-buttons {
    grid-auto-flow: row;
  }
}

/* Píldora, como el resto de los botones (y como en la app) */
.store-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  min-height: 52px;
  padding: 0.45rem 1.4rem 0.45rem 1.1rem;
  border-radius: 9999px;
  background: var(--dark);
  color: var(--blanco);
  transition: background-color 0.2s ease, transform 0.2s ease;
}

/* Su contenido es más corto que el de Android: centrado se veía corrido a la derecha */
.store-btn-apple {
  justify-content: flex-start;
  padding-left: 1.6rem;
}

.store-btn:hover {
  background: #2C3B4A;
  transform: translateY(-2px);
}

.store-icon {
  width: 22px;
  height: 22px;
  flex-shrink: 0;
}

.store-text {
  display: flex;
  flex-direction: column;
  line-height: 1.1;
}

.store-small {
  font-size: 0.7rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.8);
}

.store-big {
  font-size: 1.05rem;
  font-weight: 600;
}
</style>
