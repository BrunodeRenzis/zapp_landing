<template>
  <section id="rubros" class="section categories">
    <div class="container">
      <span class="eyebrow">Todos los oficios</span>
      <Transition name="fade" mode="out-in">
        <h2 :key="audience" class="section-title categories-title">{{ content.title }}</h2>
      </Transition>

      <ul class="categories-grid">
        <li v-for="cat in CATEGORIES" :key="cat.label" class="category-card">
          <span class="category-icon">
            <AppIcon :name="cat.icon" :size="22" />
          </span>
          <span class="category-label">{{ cat.label }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup>
import AppIcon from './AppIcon.vue'
import { CATEGORIES } from '../content'
import { useContent } from '../composables/useContent'

// Íconos de línea iguales a los de la app (sin imágenes ni fondos)
const { audience, content } = useContent('categories')
</script>

<style scoped>
/* Sin espacio arriba (viene pegada a "Cómo funciona"); desde el menú, el
   título chico queda a --aire-ancla de la barra */
.categories {
  padding-top: 0;
  scroll-margin-top: calc(var(--header-h) + var(--aire-ancla));
}

.categories-title {
  max-width: 560px;
  margin: 0 auto 3rem;
}

/* minmax(0, 1fr): una palabra larga ("Electricidad") no puede ensanchar la
   columna más allá de la pantalla */
.categories-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1rem;
}

.category-card {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  background: var(--blanco);
  border: 1px solid var(--borde);
  border-radius: var(--radio-chico);
  box-shadow: var(--sombra-card);
  padding: 1rem 1.1rem;
}

.category-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: rgba(55, 91, 139, 0.1);
  color: var(--azul);
  flex-shrink: 0;
}

.category-label {
  font-weight: 600;
  font-size: 1rem;
  color: var(--dark);
}

@media (max-width: 920px) {
  .categories-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

/* Celulares: tarjetas más compactas para que entren las dos columnas */
@media (max-width: 420px) {
  .categories-grid {
    gap: 0.75rem;
  }
  .category-card {
    padding: 0.75rem;
    gap: 0.5rem;
  }
  .category-icon {
    width: 34px;
    height: 34px;
    border-radius: 10px;
  }
  .category-label {
    font-size: 0.94rem;
  }
}

/* Celulares angostos: un rubro debajo del otro */
@media (max-width: 370px) {
  .categories-grid {
    grid-template-columns: 1fr;
  }
}
</style>
