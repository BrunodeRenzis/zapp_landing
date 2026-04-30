<template>
  <nav class="navbar" :class="{ scrolled: isScrolled }">
    <div class="container nav-inner">
      <a href="#inicio" class="logo">
        <span class="arvo logo-z">Z</span><span class="arvo logo-app">APP</span>
      </a>
      <ul class="nav-links">
        <li><a href="#inicio">Inicio</a></li>
        <li><a href="#quienes-somos">¿Quiénes somos?</a></li>
        <li><a href="#objetivos">Objetivos</a></li>
        <li><a href="#como-funciona">¿Cómo funciona?</a></li>
        <li><a href="#funcionalidades">Funcionalidades</a></li>
        <li><a href="#contacto">Contáctanos</a></li>
      </ul>
      <button class="btn-primary register-btn">Registrarse</button>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const isScrolled = ref(false)
const onScroll = () => { isScrolled.value = window.scrollY > 60 }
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

.register-btn {
  font-size: 0.87rem;
  padding: 9px 22px;
}
</style>
