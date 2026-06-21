<template>
  <section id="como-funciona" class="section how">
    <div class="container">
      <span class="eyebrow">Cómo funciona</span>
      <p class="section-subtitle how-subtitle">
        De un problema a un profesional confiable en tres pasos,
        sin llamados ni vueltas.
      </p>

      <div class="how-grid">
        <article v-for="step in steps" :key="step.number" class="step-card">
          <span class="step-number" :class="step.variant">{{ step.number }}</span>
          <h3 class="step-title">{{ step.title }}</h3>
          <p class="step-desc">{{ step.desc }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
const steps = [
  {
    number: 1,
    variant: 'is-navy',
    title: 'Publicá tu trabajo',
    desc: 'Contá tu inconveniente en un solo formulario. Sumá fotos y la urgencia.',
  },
  {
    number: 2,
    variant: 'is-orange',
    title: 'Recibí presupuestos',
    desc: 'Profesionales verificados de tu zona cotizan. Compará precio, distancia y reseñas.',
  },
  {
    number: 3,
    variant: 'is-yellow',
    title: 'Elegí y coordiná',
    desc: 'Elegí al que más te convenza, chateá y pagá seguro. El dinero se libera al terminar.',
  },
]
</script>

<style scoped>
.how-subtitle {
  margin-bottom: 3rem;
}

.how-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.step-card {
  background: #fff;
  border: 2px solid #9b9b9b;
  border-radius: 16px;
  padding: 2rem 1.75rem;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.step-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 16px 36px rgba(44, 58, 77, 0.1);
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
  font-size: 1.15rem;
  color: #fff;
  margin-bottom: 1.25rem;
}

.step-number.is-navy { background: var(--navy); }
.step-number.is-orange { background: var(--orange); }
.step-number.is-yellow {
  background: var(--yellow);
  color: var(--navy-deep);
}

.step-title {
  font-size: 1.25rem;
  color: var(--navy-deep);
  margin-bottom: 0.65rem;
}

.step-desc {
  color: var(--text);
  font-size: 0.95rem;
}

/* ============================================================
   Responsive
   ============================================================ */
@media (max-width: 820px) {
  .how-grid {
    grid-template-columns: 1fr;
    max-width: 460px;
    margin: 0 auto;
  }
}
</style>
