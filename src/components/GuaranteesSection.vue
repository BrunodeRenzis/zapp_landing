<template>
  <section id="garantias" class="section guarantees">
    <div class="container guarantees-inner">
      <span class="eyebrow guarantees-eyebrow">Por qué Zapp</span>
      <Transition name="fade" mode="out-in">
        <div :key="audience">
          <h2 class="section-title guarantees-title">{{ content.title }}</h2>
          <p class="section-subtitle guarantees-subtitle">{{ content.subtitle }}</p>

          <ul class="guarantees-grid">
            <li v-for="item in content.items" :key="item.title" class="guarantee-card">
              <span class="guarantee-icon" :class="`tone-${item.tone}`">
                <AppIcon :name="item.icon" color="blanco" :size="20" />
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
   las esquinas (opción B elegida del manual de marca). La imagen de los puntos
   toma el tamaño de la sección y ubica cada grupo desde su esquina. */
@media (max-width: 780px) {
  .guarantees {
    background: url('../assets/imgs/fondos/garantias-puntos.svg') 0 0 / 100% 100% no-repeat, var(--azul);
  }
  .guarantees-grid {
    grid-template-columns: 1fr;
    max-width: 520px;
    margin-left: auto;
    margin-right: auto;
  }
}
</style>
