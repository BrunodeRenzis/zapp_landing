<template>
  <div class="store-buttons">
    <a :href="LINKS.instalar" class="store-btn store-btn-apple" v-bind="externalAttrs(LINKS.instalar)">
      <AppIcon name="apple" color="blanco" :size="22" class="store-icon" />
      <span class="store-text">
        <span class="store-small">Descargala en</span>
        <span class="store-big">App Store</span>
      </span>
    </a>
    <a :href="LINKS.apk" class="store-btn" download="zapp.apk">
      <AppIcon name="descargar" color="blanco" :size="22" class="store-icon" />
      <span class="store-text">
        <span class="store-small">Descargá el APK para</span>
        <span class="store-big">Android</span>
      </span>
    </a>
  </div>
</template>

<script setup>
import AppIcon from './AppIcon.vue'
import { LINKS, isExternal } from '../config'

const externalAttrs = (href) => (isExternal(href) ? { target: '_blank', rel: 'noopener' } : {})
</script>

<style scoped>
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
