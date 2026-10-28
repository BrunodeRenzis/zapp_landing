<template>
  <section id="como-funciona" class="section how">
    <div class="container">
      <span class="eyebrow">Cómo funciona</span>
      <Transition name="fade" mode="out-in">
        <div :key="audience">
          <h2 class="section-title">{{ content.title }}</h2>
          <p class="section-subtitle">{{ content.subtitle }}</p>

          <ol class="how-grid">
            <li v-for="(step, i) in content.steps" :key="step.title" class="step-card">
              <div class="step-head">
                <span class="step-number" :class="`n-${i + 1}`" aria-hidden="true">{{ i + 1 }}</span>
                <h3 class="step-title"><span class="sr-only">Paso {{ i + 1 }}: </span>{{ step.title }}</h3>
              </div>
              <p class="step-desc">{{ step.desc }}</p>
            </li>
          </ol>
        </div>
      </Transition>
    </div>
  </section>
</template>

<script setup>
import { useContent } from '../composables/useContent'

const { audience, content } = useContent('how')
</script>

<style scoped>
/* Desde el menú: el título chico queda a --aire-ancla de la barra */
.how {
  scroll-margin-top: calc(var(--header-h) + var(--aire-ancla) - var(--pad));
}

.how-grid {
  list-style: none;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.25rem;
  margin-top: 3rem;
}

.step-card {
  background: var(--blanco);
  border: 1px solid var(--borde);
  border-radius: var(--radio-card);
  box-shadow: var(--sombra-card);
  padding: 1.5rem 1.6rem 1.75rem;
}

.step-head {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  margin-bottom: 0.9rem;
}

.step-number {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: 12px;
  font-family: var(--font-title);
  font-weight: 700;
  font-size: 1.2rem;
  color: var(--blanco);
  flex-shrink: 0;
}

.n-1 { background: var(--azul); }
.n-2 { background: var(--terracota-dark); }
.n-3 { background: var(--amarillo); color: var(--dark); }

.step-title {
  font-size: 1.2rem;
}

.step-desc {
  font-size: 0.975rem;
}

@media (max-width: 860px) {
  .how-grid {
    grid-template-columns: 1fr;
    max-width: 480px;
    margin-left: auto;
    margin-right: auto;
  }
}
</style>
