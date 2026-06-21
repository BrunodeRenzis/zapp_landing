<template>
  <section class="section testimonial">
    <div class="container testimonial-inner">
      <img :src="estrellas" alt="5 estrellas" class="testimonial-stars" />

      <blockquote class="testimonial-quote">
        “Publiqué a la mañana y para el mediodía tenía tres presupuestos.
        El plomero llegó el mismo día y pagué tranquila desde la app.”
      </blockquote>

      <figure class="testimonial-author">
        <img :src="opinion" alt="Laura M." class="author-avatar" />
      </figure>
    </div>
  </section>
</template>

<script setup>
import estrellas from '../assets/imgs/calificacion/estrellas.png'
import opinion from '../assets/imgs/calificacion/opinion.png'
</script>

<style scoped>
.testimonial-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.testimonial-stars {
  height: 22px;
  width: auto;
  margin-bottom: 1.6rem;
}

.testimonial-quote {
  font-family: var(--font-title);
  font-weight: 700;
  font-size: 1.5rem;
  line-height: 1.5;
  color: var(--navy-deep);
  max-width: 680px;
  margin-bottom: 1.8rem;
}

.testimonial-author {
  display: flex;
  align-items: center;
  gap: 0.85rem;
}

.author-avatar {
  
  height: 100px;
  object-fit: cover;
}

.author-info {
  display: flex;
  flex-direction: column;
  text-align: left;
}

.author-name {
  font-weight: 700;
  color: var(--navy-deep);
  font-size: 0.95rem;
}

.author-meta {
  color: var(--muted);
  font-size: 0.85rem;
}

/* ============================================================
   Responsive
   ============================================================ */
@media (max-width: 640px) {
  .testimonial-quote {
    font-size: 1.2rem;
  }
}
</style>
