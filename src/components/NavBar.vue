<template>
  <header :class="{ scrolled: isScrolled }">
    <nav class="navbar">
      <div class="container">
        <a href="#inicio" class="logo" @click="closeMenu">
          <figure>
            <picture>
              <svg width="40" height="40" viewBox="0 0 741 762" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M145.673 107.326L108.85 147.197C98.3008 158.62 80.7723 160.09 68.4684 150.583L25.921 117.708C11.9885 106.942 10.2788 86.5494 22.2244 73.6147L81.3009 9.64624C86.9799 3.49702 94.9697 0 103.34 0H579.75C590.831 0 601.009 6.10769 606.222 15.8851L649.835 97.6794L679.474 153.267C684.178 162.089 684.178 172.674 679.474 181.496L475.624 563.812C471.816 570.954 465.284 576.254 457.511 578.509L424.051 588.217C410.426 592.17 395.894 586.039 389.219 573.52L371.933 541.101C367.23 532.279 367.23 521.693 371.933 512.871L518.983 237.084L548.622 181.496C553.326 172.674 553.326 162.089 548.622 153.267L527.453 113.564C522.24 103.787 512.061 97.6794 500.981 97.6794H167.712C159.341 97.6794 151.352 101.176 145.673 107.326Z" fill="#FEBD00"/>
          <path d="M595.327 654.674L632.15 614.803C642.699 603.38 660.228 601.91 672.532 611.417L715.079 644.292C729.012 655.058 730.721 675.451 718.776 688.385L659.699 752.354C654.02 758.503 646.03 762 637.66 762H161.25C150.169 762 139.991 755.892 134.778 746.115L91.165 664.321L61.526 608.733C56.8221 599.911 56.8221 589.326 61.526 580.504L265.376 198.188C269.184 191.046 275.716 185.746 283.489 183.491L316.949 173.783C330.574 169.83 345.106 175.961 351.781 188.48L369.067 220.899C373.77 229.721 373.77 240.307 369.067 249.129L222.017 524.916L192.378 580.504C187.674 589.326 187.674 599.911 192.378 608.733L213.547 648.436C218.76 658.213 228.939 664.321 240.019 664.321H573.288C581.659 664.321 589.648 660.824 595.327 654.674Z" fill="#1E2A35"/>
        </svg>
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
