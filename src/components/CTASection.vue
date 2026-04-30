<script setup>
import ProfessionalsBanner from '../assets/imgs/impulsar-proyecto/banner-profesionales.jpg'
import UsersBanner from '../assets/imgs/impulsar-proyecto/banner-users.jpg'
</script>

<template>
  <section id="contacto" class="cta-section">
    <div class="container">
      <h2 class="section-title text-center cta-heading">¡Ayudanos a impulsar el proyecto!</h2>
      <div class="cta-cards">
        <div class="cta-card card-pro">
          <img :src="ProfessionalsBanner" alt="Profesionales" class="card-bg" />
          <div class="card-overlay overlay-blue"></div>
          <div class="card-body">
            <h3 class="card-title">Profesionales</h3>
            <p class="card-text">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Pellentesque habitant morbi tristique senectus et netus et malesuada
              fames ac turpis egestas. Vivamus luctus urna sed urna ultricies ac tempor
              dui sagittis elementum. Nam libero tempore cum soluta nobis.
            </p>
            <button class="card-btn">Registrarse</button>
          </div>
        </div>

        <div class="cta-card card-user">
          <img :src="UsersBanner" alt="Usuarios" class="card-bg" />
          <div class="card-overlay overlay-orange"></div>
          <div class="card-body">
            <h3 class="card-title">Usuarios</h3>
            <p class="card-text">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Nam libero tempore cum soluta nobis eligendi optio cumque nihil impedit
              quo minus id quod maxime placeat facere possimus omnis voluptas assumenda
              est omnis dolor repellendus.
            </p>
            <button class="card-btn">Registrarse</button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cta-section {
  padding: 5rem 0;
  background: #fff;
}

.cta-heading {
  margin-bottom: 2.5rem;
}

.cta-cards {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
}

.cta-card {
  position: relative;
  min-height: 380px;
  border-radius: 18px;
  overflow: hidden;
  display: flex;
  align-items: flex-end;
}

.card-bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.card-overlay {
  position: absolute;
  inset: 0;
  z-index: 1;
}

.overlay-blue {
  background: linear-gradient(to top, rgba(55, 91, 139, 0.92) 0%, rgba(55, 91, 139, 0.55) 100%);
}

.overlay-orange {
  background: linear-gradient(to top, rgba(216, 125, 74, 0.92) 0%, rgba(216, 125, 74, 0.55) 100%);
}

.card-body {
  position: relative;
  z-index: 2;
  padding: 2.2rem 2.5rem;
  color: white;
  width: 100%;
}

.card-title {
  font-size: 1.6rem;
  font-weight: 700;
  margin-bottom: 0.9rem;
}

.card-text {
  font-size: 0.88rem;
  line-height: 1.75;
  margin-bottom: 1.6rem;
  opacity: 0.95;
}

.card-btn {
  background: white;
  color: #375B8B;
  border: none;
  padding: 11px 30px;
  border-radius: 30px;
  font-family: 'Montserrat', sans-serif;
  font-weight: 700;
  font-size: 0.9rem;
  cursor: pointer;
  transition: background-color 0.2s, transform 0.2s;
}

.card-user .card-btn {
  color: #D87D4A;
}

.card-btn:hover {
  background: #f0f0f0;
  transform: translateY(-2px);
}

/* ── Tablet ── */
@media (max-width: 1024px) {
  .cta-card {
    min-height: 320px;
  }
  .card-body {
    padding: 1.8rem 2rem;
  }
}

/* ── Mobile ── */
@media (max-width: 768px) {
  .cta-cards {
    grid-template-columns: 1fr;
  }
  .cta-card {
    min-height: 300px;
  }
  .card-title {
    font-size: 1.3rem;
  }
  .card-text {
    font-size: 0.85rem;
  }
}
</style>
