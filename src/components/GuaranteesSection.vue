<template>
  <section
    id="garantias"
    class="section guarantees"
    :style="{ backgroundImage: `url(${background})` }"
  >
    <div class="container">
      <span class="eyebrow guarantees-eyebrow">Por qué Zapp</span>
      <h2 class="section-title guarantees-title">Contratá con tranquilidad</h2>
      <p class="section-subtitle guarantees-subtitle">
        Pensado para que sepas con quién tratás y tu plata esté siempre protegida.
      </p>

      <div class="guarantees-grid">
        <article v-for="item in items" :key="item.title" class="guarantee-card">
          <span class="guarantee-icon">
            <img :src="item.icon" :alt="item.title" />
          </span>
          <div class="guarantee-body">
            <h3 class="guarantee-title">{{ item.title }}</h3>
            <p class="guarantee-desc">{{ item.desc }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
import background from '../assets/imgs/contrata/background.png'
import garantia from '../assets/imgs/contrata/garantia.png'
import verificado from '../assets/imgs/contrata/verificado.png'
import calificacion from '../assets/imgs/contrata/calificacion.png'
import ubicacion from '../assets/imgs/contrata/ubicación.png'

const items = [
  {
    icon: garantia,
    title: 'Pago en garantía',
    desc: 'Tu dinero queda retenido y se libera cuando confirmás que el trabajo está terminado.',
  },
  {
    icon: verificado,
    title: 'Profesionales verificados',
    desc: 'Matrícula, identidad y reseñas reales de otros clientes. Sabés con quién tratás antes de contratar.',
  },
  {
    icon: calificacion,
    title: 'Calificaciones reales',
    desc: 'Solo califica quien contrató. El puntaje solo refleja trabajos hechos.',
  },
  {
    icon: ubicacion,
    title: 'Profesionales en tu zona',
    desc: 'Encontrá quien está cerca tuyo y pueda llegar rápido, incluso para urgencias del día.',
  },
]
</script>

<style scoped>
.guarantees {
  background-color: var(--navy);
  background-size: cover;
  background-position: center;
}

.guarantees-eyebrow {
  color: #eaa24e;
}

.guarantees-title {
  color: #fff;
}

.guarantees-subtitle {
  color: rgba(255, 255, 255, 0.82);
  margin-bottom: 3rem;
}

.guarantees-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.25rem;
}

.guarantee-card {
  display: flex;
  align-items: flex-start;
  gap: 1.1rem;
  background: var(--cream);
  border: 2px solid var(--yellow);
  border-radius: 16px;
  padding: 1.6rem;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.guarantee-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 16px 34px rgba(0, 0, 0, 0.22);
}

.guarantee-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 50px;
  height: 50px;
  border-radius: 12px;
  flex-shrink: 0;
}

.guarantee-icon img {
  object-fit: contain;
}

.guarantee-title {
  font-size: 1.15rem;
  color: var(--navy-deep);
  margin-bottom: 0.4rem;
}

.guarantee-desc {
  color: var(--text);
  font-size: 0.92rem;
}

/* ============================================================
   Responsive
   ============================================================ */
@media (max-width: 780px) {
  .guarantees-grid {
    grid-template-columns: 1fr;
    max-width: 480px;
    margin: 0 auto;
  }
}
</style>
