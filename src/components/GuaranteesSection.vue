<template>
  <section id="garantias" class="section guarantees">
    <!-- Pantallas chicas: puntos amarillos y blancos pegados a las esquinas
         (cada grupo se ubica desde su esquina, así no importa el alto) -->
    <svg class="guarantees-puntos" aria-hidden="true">
      <svg x="100%" overflow="visible">
        <circle cx="-30" cy="30" r="22" fill="#FEBD00" fill-opacity=".35" />
        <circle cx="-70" cy="12" r="9" fill="#FEBD00" fill-opacity=".35" />
        <circle cx="-15" cy="88" r="11" fill="#FEBD00" fill-opacity=".35" />
        <circle cx="-60" cy="58" r="14" fill="#FFFFFF" fill-opacity=".12" />
      </svg>
      <circle cx="24" cy="40" r="10" fill="#FFFFFF" fill-opacity=".12" />
      <svg y="49%" overflow="visible">
        <circle cx="8" cy="0" r="12" fill="#FFFFFF" fill-opacity=".12" />
      </svg>
      <svg x="100%" y="51%" overflow="visible">
        <circle cx="-6" cy="0" r="10" fill="#FFFFFF" fill-opacity=".12" />
      </svg>
      <svg y="100%" overflow="visible">
        <circle cx="20" cy="-50" r="24" fill="#FEBD00" fill-opacity=".35" />
        <circle cx="62" cy="-14" r="10" fill="#FEBD00" fill-opacity=".35" />
        <circle cx="14" cy="-112" r="8" fill="#FEBD00" fill-opacity=".35" />
        <circle cx="48" cy="-80" r="15" fill="#FFFFFF" fill-opacity=".12" />
      </svg>
      <svg x="100%" y="100%" overflow="visible">
        <circle cx="-10" cy="-40" r="7" fill="#FEBD00" fill-opacity=".35" />
        <circle cx="-30" cy="-80" r="18" fill="#FFFFFF" fill-opacity=".12" />
      </svg>
    </svg>

    <div class="container guarantees-inner">
      <span class="eyebrow guarantees-eyebrow">Por qué Zapp</span>
      <Transition name="fade" mode="out-in">
        <div :key="audience">
          <h2 class="section-title guarantees-title">{{ content.title }}</h2>
          <p class="section-subtitle guarantees-subtitle">{{ content.subtitle }}</p>

          <ul class="guarantees-grid">
            <li v-for="item in content.items" :key="item.title" class="guarantee-card">
              <span class="guarantee-icon" :class="`tone-${item.tone}`">
                <AppIcon :name="item.icon" :size="20" />
              </span>
              <div>
                <h3 class="guarantee-title">{{ item.title }}</h3>
                <p class="guarantee-desc">{{ item.desc }}</p>
              </div>
            </li>
          </ul>
        </div>
      </Transition>
    </div>
  </section>
</template>

<script setup>
import AppIcon from './AppIcon.vue'
import { useContent } from '../composables/useContent'

const { audience, content } = useContent('guarantees')
</script>

<style scoped>
/* Trama tal cual el diseño de Figma (las formas claras, en vectores) sobre el
   azul de la app */
.guarantees {
  background: url('../assets/imgs/fondos/garantias-trama.svg') center / cover no-repeat, var(--azul);
}

.guarantees-puntos {
  display: none;
}

/* Naranja como los otros títulos chicos, en una versión más clara del
   terracota para que se lea sobre el azul (3,4:1 a 19px en negrita) */
.guarantees-eyebrow {
  color: #F2A36F;
}

.guarantees-title {
  color: var(--blanco);
}

.guarantees-subtitle {
  color: rgba(255, 255, 255, 0.88);
}

.guarantees-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.25rem;
  margin-top: 3rem;
}

.guarantee-card {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  background: var(--crema);
  border-radius: var(--radio-card);
  padding: 1.5rem;
  box-shadow: 0 10px 30px rgba(30, 42, 53, 0.18);
}

.guarantee-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 12px;
  color: var(--blanco);
  flex-shrink: 0;
}

.tone-azul { background: var(--azul); }
.tone-terracota { background: var(--terracota-dark); }

.guarantee-title {
  font-size: 1.15rem;
  margin-bottom: 0.35rem;
}

.guarantee-desc {
  font-size: 0.95rem;
}

/* Pantallas chicas: tarjetas en columna y, en vez de la trama, puntos en
   las esquinas (opción B elegida del manual de marca) */
@media (max-width: 780px) {
  .guarantees {
    position: relative;
    overflow: hidden;
    background: var(--azul);
  }
  .guarantees-puntos {
    display: block;
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    max-width: none;
    pointer-events: none;
  }
  .guarantees-inner {
    position: relative;
  }
  .guarantees-grid {
    grid-template-columns: 1fr;
    max-width: 520px;
    margin-left: auto;
    margin-right: auto;
  }
}
</style>
