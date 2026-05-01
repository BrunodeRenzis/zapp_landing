<template>
  <header :class="{ scrolled: isScrolled }">
    <nav class="navbar">
      <div class="container">
        <a href="#inicio" class="logo" @click="closeMenu">
          <figure>
            <picture>
              <source media="(max-width: 375px)" :srcset="LogoZappMobile">
              <img :src="LogoZappDesktopTablet" alt="Logotipo de Zapp">
            </picture>
          </figure>
        </a>
        
        <div class="container-links" :class="{visible: isMenuOpen, close: !isMenuOpen}">
          <ul class="nav-links" :class="{ open: isMenuOpen, close: !isMenuOpen}">
            <li><a href="#quienes-somos" @click="closeMenu">¿Quiénes somos?</a></li>
            <li><a href="#objetivos" @click="closeMenu">Nuestros Objetivos</a></li>
            <li><a href="#como-funciona" @click="closeMenu">¿Cómo funciona?</a></li>
            <li><a class="link-cta" href="#cta" @click="closeMenu">¡Te necesitamos!</a></li>
          </ul>
          <div class="backdrop" :class="{ visible: isMenuOpen }" @click="closeMenu"></div>
        </div>
  
        <div class="nav-actions">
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
  </header>
</template>

<script setup>
// TODO corregir animacion de cierre del header

import LogoZappDesktopTablet from '../assets/imgs/general/logo-zapp-desktop-tablet.png'
import LogoZappMobile from '../assets/imgs/general/logo-zapp-mobile.png'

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
header {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  position: fixed;
  top: 0;
  z-index: 999;
  background-color: var(--titles-clr);
  transition: .2s all ease-in-out;
}

header.scrolled {
  box-shadow: 0 2px 20px rgba(0, 0, 0, 0.224);
  transition: .2s all ease-in-out;
}

.navbar {
  width: 100%;
  max-width: 1680px;
  backdrop-filter: blur(8px);
  transition: box-shadow 0.3s;
  padding: 0.8rem 0;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 1.563rem 2.5rem;
}

.navbar .container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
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
  color: var(--bg-clr);
  font-size: 0.87rem;
  font-weight: 500;
  transition: color 0.2s;
}

.nav-links a:hover {
  color: #D87D4A;
}

.nav-links .link-cta {
  background-color: var(--action-clr);
  padding: 0.625rem;
  border-radius: 10px;
  transition: .2s all ease-in-out;
}

.nav-links .link-cta:hover {
  background-color: var(--action-hover);
  color: var(--bg-clr);
}

.nav-actions {
  display: none; /* los actions arrancan en none ya que estamos adaptando desde desktop hacia mobile */
  align-items: center;
  gap: 1rem;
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
  z-index: 999;
}

.hamburger span {
  display: block;
  width: 22px;
  height: 2px;
  background: var(--action-clr);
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
  .navbar .container {
    padding: 0;
  }

  .nav-actions {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .container-links {
    position: absolute;
    top: 0;
    right: 0;
    display: flex;
    justify-content: flex-end;
    width: 100vw;
    height: 100vh;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.32s cubic-bezier(0.4, 0, 0.2, 1);
  }

  .nav-links {
    width: min(80vw, 300px);
    background: #fff;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: 0;
    padding: 2rem 1.8rem;
    z-index: 999;
    height: 100%;
    position: relative;
    box-shadow: -4px 0 30px rgba(55, 91, 139, 0.15);
    transform: translateX(100%);
    transition: transform 0.32s cubic-bezier(0.4, 0, 0.2, 1);
  }

  .nav-links li {
    width: 100%;
    border-bottom: 1px solid #f0f0f0;
  }

  .nav-links li:last-of-type {
    border-bottom: none;
    margin-top: 30px;
  }

  .nav-links a:not(.link-cta) {
    display: block;
    font-size: 1rem;
    padding: 1rem 0;
    color: #375B8B;
  }

  .nav-links .link-cta {
    font-size: 1rem;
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

  .hamburger {
    display: flex;
  }

  .backdrop {
    display: block;
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.35);
    z-index: 998;
  }

  .container-links.visible {
    opacity: 1;
    pointer-events: all;
  }
}
</style>
