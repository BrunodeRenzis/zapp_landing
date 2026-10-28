<template>
  <header class="site-header" :class="{ scrolled: isScrolled }">
    <div class="container header-inner">
      <a href="#inicio" class="brand" aria-label="Zapp, ir al inicio" @click="closeMenu">
        <BrandLogo :size="34" />
      </a>

      <!-- Navegación desktop -->
      <nav class="main-nav" aria-label="Secciones">
        <a v-for="link in links" :key="link.href" :href="link.href">{{ link.label }}</a>
      </nav>

      <!-- Acciones desktop -->
      <div class="header-actions">
        <AudienceToggle variant="dark" />
        <a :href="content.href" class="header-cta" v-bind="externalAttrs(content.href)">{{ content.cta }}</a>
      </div>

      <!-- Botón hamburguesa (mobile) -->
      <button
        type="button"
        class="hamburger"
        :class="{ open: isMenuOpen }"
        :aria-expanded="isMenuOpen"
        aria-controls="menu-mobile"
        :aria-label="isMenuOpen ? 'Cerrar menú' : 'Abrir menú'"
        @click="toggleMenu"
      >
        <span></span><span></span><span></span>
      </button>
    </div>

    <!-- Panel mobile -->
    <div id="menu-mobile" class="mobile-panel" :class="{ open: isMenuOpen }" :inert="!isMenuOpen">
      <nav class="mobile-nav" aria-label="Secciones">
        <a v-for="link in links" :key="link.href" :href="link.href" @click="closeMenu">{{ link.label }}</a>
      </nav>
      <a :href="content.href" class="header-cta mobile-cta" v-bind="externalAttrs(content.href)" @click="closeMenu">{{ content.cta }}</a>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import AudienceToggle from './AudienceToggle.vue'
import BrandLogo from './BrandLogo.vue'
import { useContent } from '../composables/useContent'
import { isExternal } from '../config'

const { content } = useContent('header')

// "Rubros" en vez de "Categorías", como en la app
const links = [
  { href: '#como-funciona', label: 'Cómo funciona' },
  { href: '#rubros', label: 'Rubros' },
  { href: '#garantias', label: 'Garantías' },
]

const externalAttrs = (href) => (isExternal(href) ? { target: '_blank', rel: 'noopener' } : {})

const isScrolled = ref(false)
const isMenuOpen = ref(false)

const onScroll = () => { isScrolled.value = window.scrollY > 8 }
const toggleMenu = () => { isMenuOpen.value = !isMenuOpen.value }
const closeMenu = () => { isMenuOpen.value = false }
const onKey = (e) => { if (e.key === 'Escape') closeMenu() }

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKey)
})
onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKey)
})
</script>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 100;
  width: 100%;
  background: var(--azul);
  transition: box-shadow 0.25s ease;
}

.site-header.scrolled {
  box-shadow: 0 6px 24px rgba(30, 42, 53, 0.22);
}

.header-inner {
  height: var(--header-h);
  display: flex;
  align-items: center;
  gap: 2.5rem;
}

.brand {
  flex-shrink: 0;
}

.main-nav {
  display: flex;
  align-items: center;
  gap: 1.75rem;
  margin-right: auto;
}

.main-nav a {
  color: var(--blanco);
  font-size: 0.95rem;
  font-weight: 500;
  padding: 0.25rem 0;
  border-bottom: 2px solid transparent;
  transition: border-color 0.2s ease;
}

.main-nav a:hover {
  border-bottom-color: var(--amarillo);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 0.85rem;
}

/* Sobre la barra azul el botón va en amarillo (como la pestaña activa de la app) */
.header-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 40px;
  padding: 0.5rem 1.15rem;
  border-radius: 9999px;
  background: var(--amarillo);
  color: var(--dark);
  font-size: 0.9rem;
  font-weight: 700;
  white-space: nowrap;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.header-cta:hover {
  background: var(--amarillo-dark);
  transform: translateY(-1px);
}

/* ---- Hamburguesa ---- */
.hamburger {
  display: none;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 5px;
  width: 44px;
  height: 44px;
  background: none;
  border: none;
  cursor: pointer;
  margin-left: auto;
}

.hamburger span {
  display: block;
  width: 24px;
  height: 2px;
  background: var(--blanco);
  border-radius: 2px;
  transition: transform 0.3s ease, opacity 0.3s ease;
}

.hamburger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
.hamburger.open span:nth-child(2) { opacity: 0; }
.hamburger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

/* ---- Panel mobile ----
   Se despliega por encima del contenido (no lo empuja): si lo empujara, al
   tocar una sección el contenido subiría mientras el menú se cierra y el
   principio de la sección quedaría tapado por la barra. */
.mobile-panel {
  display: none;
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  flex-direction: column;
  gap: 1.25rem;
  background: var(--azul);
  padding: 0 16px;
  max-height: 0;
  overflow: hidden;
  opacity: 0;
  transition: max-height 0.3s ease, opacity 0.3s ease, padding 0.3s ease;
}

.mobile-panel.open {
  max-height: 360px;
  opacity: 1;
  padding: 0.25rem 16px 1.5rem;
  box-shadow: 0 16px 32px rgba(30, 42, 53, 0.25);
}

.mobile-nav {
  display: flex;
  flex-direction: column;
}

.mobile-nav a {
  color: var(--blanco);
  font-weight: 500;
  padding: 0.9rem 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.14);
}

.mobile-cta {
  width: 100%;
  min-height: 48px;
}

/* ============================================================
   Responsive
   ============================================================ */
@media (max-width: 1100px) {
  .header-inner {
    gap: 1.5rem;
  }
  .main-nav {
    gap: 1.25rem;
  }
}

@media (max-width: 960px) {
  .main-nav,
  .header-actions {
    display: none;
  }
  .hamburger,
  .mobile-panel {
    display: flex;
  }
}
</style>
