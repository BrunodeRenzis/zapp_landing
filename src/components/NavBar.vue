<template>
  <header class="site-header" :class="{ scrolled: isScrolled }">
    <div class="container header-inner">
      <!-- Logo -->
      <a href="#inicio" class="brand" @click="closeMenu">
        <img :src="logoZapp" alt="Zapp" />
        <span class="brand-name">Zapp</span>
      </a>

      <!-- Navegación desktop -->
      <nav class="main-nav">
        <a href="#como-funciona">¿Cómo funciona?</a>
        <a href="#categorias">Categorías</a>
        <a href="#garantias">Garantías</a>
      </nav>

      <!-- Acciones desktop -->
      <div class="header-actions">
        <AudienceToggle />
        <a href="#cta" class="btn btn-primary">Publicar trabajo</a>
      </div>

      <!-- Botón hamburguesa (mobile) -->
      <button
        class="hamburger"
        :class="{ open: isMenuOpen }"
        @click="toggleMenu"
        :aria-expanded="isMenuOpen"
        aria-label="Abrir menú"
      >
        <span></span><span></span><span></span>
      </button>
    </div>

    <!-- Panel mobile -->
    <div class="mobile-panel" :class="{ open: isMenuOpen }">
      <nav class="mobile-nav">
        <a href="#como-funciona" @click="closeMenu">¿Cómo funciona?</a>
        <a href="#categorias" @click="closeMenu">Categorías</a>
        <a href="#garantias" @click="closeMenu">Garantías</a>
      </nav>
      <AudienceToggle class="mobile-toggle" />
      <a href="#cta" class="btn btn-primary mobile-cta" @click="closeMenu">Publicar trabajo</a>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import AudienceToggle from './AudienceToggle.vue'
import logoZapp from '../assets/imgs/logo/logo_zapp.png'

const isScrolled = ref(false)
const isMenuOpen = ref(false)

const onScroll = () => { isScrolled.value = window.scrollY > 20 }
const toggleMenu = () => { isMenuOpen.value = !isMenuOpen.value }
const closeMenu = () => { isMenuOpen.value = false }

onMounted(() => window.addEventListener('scroll', onScroll))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 100;
  width: 100%;
  background: var(--navy);
  transition: box-shadow 0.25s ease;
}

.site-header.scrolled {
  box-shadow: 0 4px 24px rgba(44, 58, 77, 0.25);
}

.header-inner {
  height: var(--header-h);
  display: flex;
  align-items: center;
  gap: 2rem;
}

.brand {
  display: flex;
  align-items: flex-end;
  gap: 10px;
  flex-shrink: 0;
}

.brand img {
  height: 40px;
  width: auto;
}

.brand-name {
  font-family: var(--font-title);
  font-weight: 700;
  font-size: 2.5rem;
  line-height: 1;
  color: var(--navy-deep);
}

.main-nav {
  display: flex;
  align-items: center;
  gap: 2rem;
  margin-right: auto;
}

.main-nav a {
  color: #fff;
  font-size: 1rem;
  font-weight: 700;
  transition: color 0.2s ease;
}

.main-nav a:hover {
  color: var(--yellow);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 1rem;
}

/* Botón compacto en la barra de navegación */
.header-actions .btn-primary {
  padding: 0.58rem 1.1rem;
  font-size: 0.85rem;
  border-radius: 10px;
}

/* ---- Hamburguesa ---- */
.hamburger {
  display: none;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  width: 40px;
  height: 40px;
  background: none;
  border: none;
  cursor: pointer;
  margin-left: auto;
}

.hamburger span {
  display: block;
  width: 24px;
  height: 2px;
  background: #fff;
  border-radius: 2px;
  transition: transform 0.3s ease, opacity 0.3s ease;
}

.hamburger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
.hamburger.open span:nth-child(2) { opacity: 0; }
.hamburger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

/* ---- Panel mobile ---- */
.mobile-panel {
  display: none;
  flex-direction: column;
  gap: 1.25rem;
  background: var(--navy);
  padding: 0 24px;
  max-height: 0;
  overflow: hidden;
  opacity: 0;
  transition: max-height 0.32s ease, opacity 0.32s ease, padding 0.32s ease;
}

.mobile-panel.open {
  max-height: 420px;
  opacity: 1;
  padding: 0.5rem 24px 1.75rem;
}

.mobile-nav {
  display: flex;
  flex-direction: column;
}

.mobile-nav a {
  color: #fff;
  font-weight: 500;
  padding: 0.9rem 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
}

.mobile-cta {
  width: 100%;
}

/* ============================================================
   Responsive
   ============================================================ */
@media (max-width: 900px) {
  .main-nav,
  .header-actions {
    display: none;
  }
  .hamburger {
    display: flex;
  }
  .mobile-panel {
    display: flex;
  }
  .mobile-toggle {
    align-self: flex-start;
  }
}
</style>
