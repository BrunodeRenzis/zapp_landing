<template>
  <section id="categorias" class="section categories">
    <div class="container">
      <span class="eyebrow">Todos los oficios</span>
      <h2 class="section-title">Sea lo que sea, hay<br />alguien que lo resuelve</h2>

      <div class="categories-grid">
        <article v-for="cat in categories" :key="cat.label" class="category-card">
          <img :src="cat.icon" :alt="cat.label" class="category-icon" :class="{ 'is-small': cat.small }" />
          <span class="category-label">{{ cat.label }}</span>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
import plomeria from '../assets/imgs/rubros/plomeria.png'
import gasista from '../assets/imgs/rubros/gasista.png'
import pintor from '../assets/imgs/rubros/pintor.png'
import cerrajero from '../assets/imgs/rubros/cerrajero.png'
import carpinteria from '../assets/imgs/rubros/carpinteria.png'
import electricista from '../assets/imgs/rubros/electricista.png'
import jardineria from '../assets/imgs/rubros/jardinería.png'
import albanileria from '../assets/imgs/rubros/albañileria.png'

const categories = [
  { label: 'Plomería', icon: plomeria },
  { label: 'Gas', icon: gasista, small: true },
  { label: 'Pintura', icon: pintor },
  { label: 'Cerrajería', icon: cerrajero },
  { label: 'Carpintería', icon: carpinteria },
  { label: 'Electricidad', icon: electricista, small: true },
  { label: 'Jardinería', icon: jardineria },
  { label: 'Albañilería', icon: albanileria },
]
</script>

<style scoped>
.section-title {
  margin-bottom: 3rem;
}

.categories-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.1rem;
}

.category-card {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  background: #fff;
  border: 2px solid #fcd2a2d6;
  border-radius: 14px;
  padding: 1rem 1.25rem;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.category-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 28px rgba(44, 58, 77, 0.1);
}

.category-icon {
  width: 30px;
  height: 30px;
  object-fit: contain;
  flex-shrink: 0;
}

/* Gas y Electricidad traen menos padding interno: los achico para emparejar */
.category-icon.is-small {
  width: 25px;
  height: 25px;
}

.category-label {
  font-family: var(--font-title);
  font-weight: 700;
  font-size: 0.95rem;
  color: var(--navy-deep);
}

/* ============================================================
   Responsive
   ============================================================ */
@media (max-width: 920px) {
  .categories-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 460px) {
  .categories-grid {
    grid-template-columns: 1fr;
  }
}
</style>
