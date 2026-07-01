<template>
  <section id="inicio" class="hero">
    <div class="container hero-inner">
      <!-- Columna texto -->
      <div class="hero-text">
        <span class="badge-marketplace">Marketplace de oficios</span>

        <h1 class="hero-title">
          El profesional que necesitás,
          <span class="accent">a un toque</span> 
          <p>de distancia.</p>
        </h1>

        <p class="hero-desc">
          Publicá tu trabajo gratis en <strong>Zapp</strong> y recibí presupuestos de
          profesionales verificados de tu zona. Compará, elegí y coordiná todo desde la app.
        </p>

        <div class="hero-actions">
          <a href="#" class="store-btn" aria-label="Descargar en App Store">
            <img :src="appStore" alt="App Store" />
          </a>
          <a href="#" class="store-btn" aria-label="Descargar en Google Play">
            <img :src="googlePlay" alt="Google Play" />
          </a>
          <a href="#cta" class="btn btn-primary">Publicar un trabajo</a>
        </div>

        <ul class="hero-stats">
          <li>
            <strong>+50.000</strong>
            <span>trabajos resueltos</span>
          </li>
          <li>
            <strong>4.8 ★</strong>
            <span>calificación</span>
          </li>
          <li>
            <strong>100%</strong>
            <span>pago protegido</span>
          </li>
        </ul>
      </div>

      <!-- Columna mockup -->
      <figure class="hero-figure">
        <img :src="cellDemo" alt="App de Zapp en un celular" class="hero-phone" />
      </figure>
    </div>

    <!-- Banda de métricas -->
    <div class="stats-band">
      <div class="stats-trama" :style="{ backgroundImage: `url(${trama})` }"></div>
      <div class="container stats-band-inner">
        <div class="stat">
          <strong>+30.000</strong>
          <span>usuarios activos</span>
        </div>
        <div class="stat">
          <strong>+3.000</strong>
          <span>profesionales verificados</span>
        </div>
        <div class="stat">
          <strong>+300.000</strong>
          <span>descargas de la aplicación</span>
        </div>
        <div class="stat">
          <strong>-24hs</strong>
          <span>tiempo de respuesta promedio</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import cellDemo from '../assets/imgs/header/cell-demo.png'
import appStore from '../assets/imgs/header/app-store.png'
import googlePlay from '../assets/imgs/header/google-play.png'
import trama from '../assets/imgs/trama/trama.svg'
</script>

<style scoped>
.hero {
  width: 100%;
  padding-top: 56px;
}

.hero-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 3rem;
  padding-bottom: 80px;
}

/* ---- Texto ---- */
.hero-text {
  flex: 1 1 0;
  max-width: 560px;
}

.badge-marketplace {
  display: inline-block;
  background: var(--badge-bg);
  color: var(--badge-text);
  font-weight: 700;
  font-size: 0.78rem;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  padding: 0.5rem 1.1rem;
  border-radius: 999px;
  margin-bottom: 1.6rem;
}

.hero-title {
  font-size: clamp(2.4rem, 4.6vw, 4rem);
  color: var(--navy-deep);
  margin-bottom: 1.4rem;
  width: 90%;
}

.hero-title .accent {
  color: var(--navy);
}

.hero-desc {
  font-size: 1.02rem;
  color: var(--text);
  max-width: 460px;
  margin-bottom: 2rem;
}

.hero-desc strong {
  color: var(--navy-deep);
  font-weight: 700;
}

/* ---- Acciones ---- */
.hero-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.65rem;
  margin-bottom: 2.6rem;
}

/* Los 3 botones comparten la misma altura para alinearse en un renglón */
.hero-actions .btn-primary {
  height: 46px;
  padding: 0 1.15rem;
  font-size: 0.9rem;
}

.store-btn {
  display: inline-flex;
  transition: transform 0.2s ease;
}

.store-btn:hover {
  transform: translateY(-2px);
}

.store-btn img {
  height: 46px;
  width: auto;
}

/* ---- Stats del hero ---- */
.hero-stats {
  display: flex;
  gap: 2.6rem;
}

.hero-stats li {
  display: flex;
  flex-direction: column;
}

.hero-stats strong {
  font-family: var(--font-title);
  font-size: 1.7rem;
  color: var(--navy);
  line-height: 1.1;
}

.hero-stats span {
  font-size: 0.85rem;
  color: var(--muted);
}

/* ---- Mockup ---- */
.hero-figure {
  flex: 0 0 auto;
  display: flex;
  justify-content: center;
}

.hero-phone {
  width: 100%;
  max-width: 420px;
  filter: drop-shadow(0 24px 48px rgba(44, 58, 77, 0.22));
}

/* ============================================================
   Banda de métricas (full-bleed navy + trama)
   ============================================================ */
.stats-band {
  position: relative;
  width: 100%;
  background: var(--navy);
  overflow: hidden;
}

.stats-trama {
  position: absolute;
  inset: 0;
  background-repeat: repeat;
  background-size: 520px auto;
  opacity: 0.1;
  pointer-events: none;
}

.stats-band-inner {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
  padding-top: 40px;
  padding-bottom: 40px;
}

.stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
}

.stat strong {
  font-family: var(--font-title);
  font-size: 1.9rem;
  color: #fff;
  line-height: 1.1;
}

.stat span {
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.78);
}

/* ============================================================
   Responsive
   ============================================================ */
@media (max-width: 980px) {
  .hero-inner {
    flex-direction: column;
    text-align: center;
    gap: 2.5rem;
    padding-bottom: 64px;
  }
  .hero-text {
    max-width: 620px;
  }
  .hero-desc {
    max-width: 100%;
  }
  .hero-actions,
  .hero-stats {
    justify-content: center;
  }
  .hero-phone {
    max-width: 340px;
  }
}

@media (max-width: 720px) {
  .stats-band-inner {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.75rem 1rem;
  }
}

@media (max-width: 480px) {
  .hero-stats {
    gap: 1.5rem;
  }
  .hero-stats strong {
    font-size: 1.4rem;
  }
  .hero-actions .btn-primary {
    height: 44px;
  }
  .store-btn img {
    height: 44px;
  }
}
</style>
