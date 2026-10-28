<template>
  <section id="cta" class="section cta">
    <div class="container">
      <!-- Fondo tal cual el diseño de Figma: degradé azul con círculos (en vectores) -->
      <div class="cta-banner">
        <Transition name="fade" mode="out-in">
          <div :key="audience" class="cta-content">
            <h2 class="cta-title">{{ content.title }}</h2>
            <p class="cta-text">{{ content.text }}</p>
            <a :href="content.button.href" class="btn btn-light" v-bind="externalAttrs(content.button.href)">
              {{ content.button.label }}
            </a>
          </div>
        </Transition>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useContent } from '../composables/useContent'
import { isExternal } from '../config'

const { audience, content } = useContent('cta')

const externalAttrs = (href) => (isExternal(href) ? { target: '_blank', rel: 'noopener' } : {})
</script>

<style scoped>
.cta {
  padding-top: 0;
}

.cta-banner {
  position: relative;
  overflow: hidden;
  border-radius: 28px;
  background: url('../assets/imgs/fondos/cta-fondo.svg') center / cover no-repeat, var(--azul);
  padding: 4rem 2rem;
  text-align: center;
}

.cta-title {
  color: var(--blanco);
  font-size: clamp(1.6rem, 1.1rem + 1.5vw, 2.25rem);
  margin-bottom: 0.75rem;
}

.cta-text {
  color: rgba(255, 255, 255, 0.88);
  font-size: 1.0625rem;
  max-width: 520px;
  margin: 0 auto 1.75rem;
}

@media (max-width: 640px) {
  .cta-banner {
    padding: 3rem 1.25rem;
    border-radius: var(--radio-card);
  }
}
</style>
