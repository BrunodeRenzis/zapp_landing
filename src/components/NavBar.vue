<template>
  <nav class="navbar" :class="{ scrolled: isScrolled }">
    <div class="container nav-inner">
      <a href="#inicio" class="logo" @click="closeMenu">
        <span class="arvo logo-z">Z</span><span class="arvo logo-app">APP</span>
      </a>

      <ul class="nav-links" :class="{ open: isMenuOpen }">
        <li><a href="#inicio" @click="closeMenu">Inicio</a></li>
        <li><a href="#quienes-somos" @click="closeMenu">¿Quiénes somos?</a></li>
        <li><a href="#objetivos" @click="closeMenu">Objetivos</a></li>
        <li><a href="#como-funciona" @click="closeMenu">¿Cómo funciona?</a></li>
        <li><a href="#funcionalidades" @click="closeMenu">Funcionalidades</a></li>
        <li><a href="#contacto" @click="closeMenu">Contáctanos</a></li>
        <li class="mobile-only-btn">
          <button class="btn-primary" @click="closeMenu">Registrarse</button>
        </li>
      </ul>

      <div class="nav-actions">
        <button class="btn-primary register-btn">Registrarse</button>
        <button
          class="hamburger"
          :class="{ open: isMenuOpen }"
          @click="toggleMenu"
          :aria-expanded="isMenuOpen"
          aria-label="Menú"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </div>
  </nav>
  <div class="backdrop" :class="{ visible: isMenuOpen }" @click="closeMenu"></div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const isScrolled = ref(false)
const isMenuOpen = ref(false)

const onScroll = () => { isScrolled.value = window.scrollY > 60 }
const toggleMenu = () => { isMenuOpen.value = !isMenuOpen.value }
const closeMenu = () => { isMenuOpen.value = false }

onMounted(() => window.addEventListener('scroll', onScroll))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  width: 100%;
  z-index: 999;
  background: rgba(255, 255, 255, 0.97);
  backdrop-filter: blur(8px);
  transition: box-shadow 0.3s;
  padding: 0.8rem 0;
}

.navbar.scrolled {
  box-shadow: 0 2px 20px rgba(55, 91, 139, 0.14);
}

.nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  text-decoration: none;
  display: flex;
  align-items: baseline;
  flex-shrink: 0;
}

.logo-z {
  font-size: 2rem;
  font-weight: 700;
  color: #D87D4A;
  line-height: 1;
}

.logo-app {
  font-size: 2rem;
  font-weight: 700;
  color: #375B8B;
  line-height: 1;
}

.nav-links {
  display: flex;
  list-style: none;
  gap: 1.6rem;
  align-items: center;
}

.nav-links a {
  text-decoration: none;
  color: #375B8B;
  font-size: 0.87rem;
  font-weight: 500;
  transition: color 0.2s;
}

.nav-links a:hover {
  color: #D87D4A;
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.register-btn {
  font-size: 0.87rem;
  padding: 9px 22px;
}

/* Hamburger – hidden on desktop */
.hamburger {
  display: none;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 6px;
  width: 36px;
  height: 36px;
}

.hamburger span {
  display: block;
  width: 22px;
  height: 2px;
  background: #375B8B;
  border-radius: 2px;
  transition: transform 0.3s ease, opacity 0.3s ease;
  transform-origin: center;
}

.hamburger.open span:nth-child(1) {
  transform: translateY(7px) rotate(45deg);
}
.hamburger.open span:nth-child(2) {
  opacity: 0;
  transform: scaleX(0);
}
.hamburger.open span:nth-child(3) {
  transform: translateY(-7px) rotate(-45deg);
}

/* Mobile-only register inside nav – hidden on desktop */
.mobile-only-btn {
  display: none;
}

/* Backdrop */
.backdrop {
  display: none;
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.35);
  z-index: 998;
  opacity: 0;
  transition: opacity 0.3s;
}

/* ── Tablet (≤ 1024px) ── */
@media (max-width: 1024px) {
  .nav-links {
    gap: 1.1rem;
  }
  .nav-links a {
    font-size: 0.82rem;
  }
  .register-btn {
    font-size: 0.82rem;
    padding: 8px 18px;
  }
}

/* ── Mobile (≤ 768px) ── */
@media (max-width: 768px) {
  .nav-links {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    width: min(80vw, 300px);
    background: #fff;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    gap: 0;
    padding: 2rem 1.8rem;
    z-index: 999;
    transform: translateX(100%);
    transition: transform 0.32s cubic-bezier(0.4, 0, 0.2, 1);
    box-shadow: -4px 0 30px rgba(55, 91, 139, 0.15);
  }

  .nav-links li {
    width: 100%;
    border-bottom: 1px solid #f0f0f0;
  }

  .nav-links li:last-of-type {
    border-bottom: none;
  }

  .nav-links a {
    display: block;
    font-size: 1rem;
    padding: 1rem 0;
    color: #375B8B;
  }

  .nav-links.open {
    transform: translateX(0);
  }

  .mobile-only-btn {
    display: block;
    padding-top: 1.5rem;
  }

  .mobile-only-btn button {
    width: 100%;
  }

  /* Hide desktop register button */
  .register-btn {
    display: none;
  }

  /* Show hamburger */
  .hamburger {
    display: flex;
  }

  /* Show backdrop when menu open */
  .backdrop {
    display: block;
  }

  .backdrop.visible {
    opacity: 1;
  }
}
</style>
