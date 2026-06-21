<template>
  <section id="cta" class="section cta">
    <div class="container">
      <div class="cta-banner" :style="{ backgroundImage: `url(${banner})` }">
        <h2 class="cta-title">¿Tenés un problema en casa?</h2>
        <p class="cta-subtitle">
          Publicalo gratis y recibí presupuestos hoy mismo. Sin compromiso.
        </p>
        <a href="#inicio" class="btn btn-light cta-btn">Publicar un trabajo</a>
      </div>
    </div>
  </section>
</template>

<script setup>
import banner from '../assets/imgs/cta/banner-cta.png'
</script>

<style scoped>
.cta-banner {
  position: relative;
  background-color: var(--navy);
  background-size: cover;
  background-position: center;
  border-radius: 28px;
  padding: 4rem 2rem;
  text-align: center;
  overflow: hidden;
}

.cta-title {
  color: #fff;
  font-size: 2rem;
  margin-bottom: 0.9rem;
}

.cta-subtitle {
  color: rgba(255, 255, 255, 0.85);
  font-size: 1.02rem;
  max-width: 520px;
  margin: 0 auto 1.8rem;
}

.cta-btn {
  padding: 0.85rem 2rem;
}

/* ============================================================
   Responsive
   ============================================================ */
@media (max-width: 640px) {
  .cta-banner {
    padding: 3rem 1.5rem;
  }
  .cta-title {
    font-size: 1.5rem;
  }
}
</style>
