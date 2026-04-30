<template>
  <section id="quienes-somos" class="about-section">
    <div class="container">
      <h2 class="section-title text-center">¿Quiénes somos?</h2>
      <div class="about-intro">
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          <a href="#" class="link-orange">Conectate</a> y descubrí cómo Zapp transforma la
          manera en que los profesionales y los usuarios se encuentran. Pellentesque habitant
          morbi tristique senectus et netus et malesuada fames ac turpis egestas.
          <a href="#" class="link-orange">Registrate ya</a> y empezá a disfrutar de todos los
          beneficios. Nam libero tempore cum soluta nobis eligendi optio cumque nihil impedit
          quo minus id quod maxime placeat facere possimus omnis voluptas assumenda.
        </p>
      </div>
      <div class="about-cards">
        <div class="about-card" v-for="(card, i) in cards" :key="i">
          <img :src="card.img" :alt="card.label" class="about-img" />
          <p class="about-label">{{ card.label }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const cards = [
  {
    img: 'https://picsum.photos/seed/workshop88/380/230',
    label: 'Profesionales que ofrecen sus servicios'
  },
  {
    img: 'https://picsum.photos/seed/mobile77/380/230',
    label: 'Usuarios que buscan soluciones rápidas'
  },
  {
    img: 'https://picsum.photos/seed/team55/380/230',
    label: 'Una comunidad que crece junta'
  },
]
</script>

<style scoped>
.about-section {
  padding: 5rem 0;
  background: #fff;
}

.about-intro {
  max-width: 800px;
  margin: 0 auto 3rem;
  text-align: center;
  line-height: 1.85;
  color: #555;
  font-size: 0.96rem;
}

.link-orange {
  color: #D87D4A;
  font-weight: 600;
  text-decoration: none;
}

.link-orange:hover {
  text-decoration: underline;
}

.about-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}

.about-card {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
}

.about-img {
  width: 100%;
  height: 210px;
  object-fit: cover;
  border-radius: 14px;
}

.about-label {
  font-size: 0.9rem;
  color: #555;
  font-weight: 500;
  text-align: center;
  line-height: 1.5;
}

/* ── Tablet ── */
@media (max-width: 1024px) {
  .about-cards {
    grid-template-columns: repeat(2, 1fr);
  }
  .about-cards .about-card:last-child {
    grid-column: 1 / -1;
    max-width: 380px;
    margin: 0 auto;
  }
}

/* ── Mobile ── */
@media (max-width: 768px) {
  .about-cards {
    grid-template-columns: 1fr;
  }
  .about-cards .about-card:last-child {
    grid-column: auto;
    max-width: 100%;
    margin: 0;
  }
  .about-intro {
    margin-bottom: 2rem;
  }
}
</style>
