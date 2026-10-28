<template>
  <section class="section testimonial" aria-label="Opinión de un usuario">
    <Transition name="fade" mode="out-in">
      <figure :key="audience" class="container testimonial-inner">
        <div class="testimonial-stars" role="img" aria-label="5 de 5 estrellas">
          <AppIcon v-for="n in 5" :key="n" name="star" :size="30" filled />
        </div>

        <blockquote class="testimonial-quote">“{{ content.quote }}”</blockquote>

        <figcaption class="testimonial-author">
          <img v-if="content.photo" :src="content.photo" alt="" class="author-avatar" width="72" height="72" />
          <span v-else class="author-avatar author-initial" aria-hidden="true">{{ content.name.charAt(0) }}</span>
          <span class="author-info">
            <span class="author-name">{{ content.name }}</span>
            <span class="author-meta">{{ content.meta }}</span>
          </span>
        </figcaption>
      </figure>
    </Transition>
  </section>
</template>

<script setup>
import AppIcon from './AppIcon.vue'
import { useContent } from '../composables/useContent'

// Nombre y foto van como texto e imagen recortada en círculo: antes eran una
// sola imagen con fondo blanco que se veía como un recuadro sobre el crema.
const { audience, content } = useContent('testimonial')
</script>

<style scoped>
.testimonial-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.testimonial-stars {
  display: flex;
  gap: 6px;
  color: var(--amarillo);
  margin-bottom: 1.5rem;
}

.testimonial-quote {
  font-family: var(--font-title);
  font-weight: 700;
  font-size: clamp(1.3rem, 1rem + 1vw, 1.75rem);
  line-height: 1.45;
  color: var(--dark);
  max-width: 760px;
  margin-bottom: 1.75rem;
}

.testimonial-author {
  display: flex;
  align-items: center;
  gap: 1rem;
  text-align: left;
}

.author-avatar {
  width: 72px;
  height: 72px;
  border-radius: 9999px;
  object-fit: cover;
  object-position: center 22%;
  flex-shrink: 0;
}

.author-initial {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: rgba(216, 125, 74, 0.15);
  color: var(--terracota-dark);
  font-weight: 700;
  font-size: 1.6rem;
}

.author-info {
  display: flex;
  flex-direction: column;
  line-height: 1.35;
}

.author-name {
  font-family: var(--font-title);
  font-weight: 700;
  font-size: 1.25rem;
  color: var(--dark);
}

.author-meta {
  font-size: 1rem;
}
</style>
