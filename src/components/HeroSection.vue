<template>
  <section id="inicio" class="hero">
    <div class="container hero-inner">
      <!-- Columna texto -->
      <div class="hero-text">
        <!-- En celular el selector no entra en la barra: va acá arriba -->
        <AudienceToggle variant="light" class="hero-toggle" />

        <Transition name="fade" mode="out-in">
          <div :key="audience" class="hero-copy">
            <span class="hero-chip">{{ content.chip }}</span>
            <h1 class="hero-title">
              {{ content.title[0] }} <span class="accent">{{ content.title[1] }}</span> {{ content.title[2] }}
            </h1>
            <p class="hero-desc">{{ content.desc }}</p>

            <div class="hero-actions">
              <a :href="content.primary.href" class="btn btn-primary" v-bind="externalAttrs(content.primary.href)">
                {{ content.primary.label }}
              </a>
              <a :href="content.secondary.href" class="btn btn-outline">{{ content.secondary.label }}</a>
            </div>
          </div>
        </Transition>

        <StoreButtons id="descargar" class="hero-stores" />

        <Transition name="fade" mode="out-in">
          <ul :key="audience" class="hero-stats">
            <li v-for="stat in content.stats" :key="stat.label">
              <strong :class="{ 'stat-palabra': stat.palabra }">{{ stat.value }}</strong>
              <span>{{ stat.label }}</span>
            </li>
          </ul>
        </Transition>
      </div>

      <!-- Columna celular -->
      <div class="hero-visual">
        <Transition name="fade" mode="out-in">
          <div :key="audience" class="hero-phone-wrap">
            <PhoneMockup :screen="content.screen" :alt="content.screenAlt" />
            <div
              v-for="(badge, i) in content.badges"
              :key="badge.title"
              class="hero-badge"
              :class="`badge-${i + 1}`"
              aria-hidden="true"
            >
              <span class="badge-icon" :class="`tone-${badge.tone}`">
                <AppIcon :name="badge.icon" color="blanco" :size="18" />
              </span>
              <span class="badge-text">
                <strong>{{ badge.title }}</strong>
                <span>{{ badge.text }}</span>
              </span>
            </div>
          </div>
        </Transition>
      </div>
    </div>
  </section>
</template>

<script setup>
import AudienceToggle from './AudienceToggle.vue'
import StoreButtons from './StoreButtons.vue'
import PhoneMockup from './PhoneMockup.vue'
import AppIcon from './AppIcon.vue'
import { useContent } from '../composables/useContent'
import { isExternal } from '../config'

const { audience, content } = useContent('hero')

const externalAttrs = (href) => (isExternal(href) ? { target: '_blank', rel: 'noopener' } : {})
</script>

<style scoped>
.hero {
  position: relative;
  width: 100%;
  overflow: hidden;
  /* El logo (arriba y en el pie) lleva a #inicio: sin esto la página quedaba
     corrida el alto de la barra de arriba, que tapaba el principio */
  scroll-margin-top: var(--header-h);
  /* Manchas suaves de fondo tal cual Figma: azul arriba a la derecha y
     terracota abajo a la izquierda, al 12% (con los colores de la app) */
  background:
    radial-gradient(circle 270px at calc(100% - 100px) 130px, rgba(55, 91, 139, 0.12), rgba(55, 91, 139, 0)),
    radial-gradient(circle 200px at 50px 83%, rgba(216, 125, 74, 0.12), rgba(216, 125, 74, 0)),
    var(--crema);
}

.hero-inner {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 440px;
  align-items: center;
  gap: 3rem;
  padding-top: 56px;
  padding-bottom: 72px;
}

/* ---- Texto ---- */
.hero-text {
  max-width: 580px;
}

.hero-toggle {
  display: none;
}

/* Colores del cartel tal cual el diseño de Figma */
.hero-chip {
  display: inline-block;
  background: #F6E7D9;
  border: 1px solid #ECCFB6;
  color: #B96A3C;
  font-weight: 600;
  font-size: 0.875rem;
  padding: 0.4rem 1rem;
  border-radius: 9999px;
  margin-bottom: 1.25rem;
}

.hero-title {
  font-size: clamp(2.25rem, 2.125rem + 0.94vw, 3.25rem);
  line-height: 1.12;
  margin-bottom: 1.25rem;
}

.hero-title .accent {
  color: var(--azul);
}

.hero-desc {
  font-size: 1.125rem;
  line-height: 1.65;
  max-width: 520px;
  margin-bottom: 1.75rem;
}

/* ---- Acciones ---- */
.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.hero-stores {
  margin-bottom: 2.25rem;
}

/* ---- Números chicos ---- */
.hero-stats {
  --tam-dato: 1.75rem;
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 1rem 2.5rem;
}

.hero-stats li {
  display: flex;
  flex-direction: column;
}

.hero-stats strong {
  font-family: var(--font-title);
  font-size: var(--tam-dato);
  line-height: 1.1;
  color: var(--azul);
}

/* Una palabra pesa más que un número al mismo tamaño */
.hero-stats strong.stat-palabra {
  font-size: calc(var(--tam-dato) * 0.8);
}

.hero-stats span {
  font-size: 0.875rem;
}

/* ---- Celular ---- */
.hero-visual {
  display: flex;
  justify-content: flex-start;
  padding-left: 24px;
}

.hero-phone-wrap {
  position: relative;
}

/* Carteles flotantes: casi todo afuera del celular para no tapar la pantalla */
.hero-badge {
  position: absolute;
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.6rem 0.9rem 0.6rem 0.65rem;
  border-radius: var(--radio-chico);
  background: var(--blanco);
  box-shadow: var(--sombra-flotante);
  white-space: nowrap;
  animation: flotar 6s ease-in-out infinite;
}

/* --solape = cuánto entra el cartel sobre el celular (menos espacio, más solape) */
.hero-phone-wrap {
  --solape: 16px;
}

.badge-1 {
  top: 64px;
  right: calc(100% - var(--solape));
}

.badge-2 {
  bottom: 120px;
  left: calc(100% - var(--solape));
  animation-delay: -3s;
}

.badge-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 10px;
  flex-shrink: 0;
}

.tone-azul { background: var(--azul); }
.tone-terracota { background: var(--terracota-dark); }

.badge-text {
  display: flex;
  flex-direction: column;
  line-height: 1.25;
}

.badge-text strong {
  font-size: 0.9rem;
  color: var(--dark);
}

.badge-text span {
  font-size: 0.78rem;
}

@keyframes flotar {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}

/* ============================================================
   Responsive
   ============================================================ */
/* En pantallas anchas sobra lugar a la derecha: el celular va centrado en su
   columna para alejarlo del título */
@media (min-width: 1400px) {
  .hero-visual {
    justify-content: center;
    padding-left: 0;
  }
}

@media (max-width: 1279px) {
  .hero-phone-wrap { --solape: 68px; }
}

@media (max-width: 1100px) {
  .hero-inner {
    grid-template-columns: minmax(0, 1fr) 360px;
  }
  .hero-visual {
    justify-content: center;
    padding-left: 0;
  }
  .hero-phone-wrap { --solape: 108px; }
  .hero-badge { padding: 0.5rem 0.75rem 0.5rem 0.55rem; }
  .badge-text strong { font-size: 0.82rem; }
  .badge-text span { font-size: 0.72rem; }
}

@media (max-width: 960px) {
  .hero-inner {
    grid-template-columns: 1fr;
    justify-items: center;
    text-align: center;
    gap: 3rem;
    padding-top: 32px;
    padding-bottom: 64px;
  }
  .hero-text {
    max-width: 620px;
  }
  .hero-toggle {
    display: inline-flex;
    margin-bottom: 1.5rem;
  }
  .hero-phone-wrap { --solape: 16px; }
  .hero-desc {
    margin-left: auto;
    margin-right: auto;
  }
  .hero-actions,
  .hero-stats,
  .hero-stores {
    justify-content: center;
  }
}

@media (max-width: 700px) {
  .hero-phone-wrap { --solape: 58px; }
}

@media (max-width: 560px) {
  .hero-actions .btn {
    flex: 1 1 100%;
  }
  .hero-stats {
    --tam-dato: 1.45rem;
    gap: 1rem 1.25rem;
  }
  /* En celulares no hay lugar a los costados: sin carteles, la pantalla se ve entera */
  .hero-badge {
    display: none;
  }
}

@media (max-width: 380px) {
  .hero-toggle button {
    padding: 0.4rem 0.7rem;
    font-size: 0.8rem;
  }
}
</style>
