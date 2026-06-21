<template>
  <footer class="site-footer">
    <div class="container footer-top">
      <div class="footer-brand">
        <a href="#inicio" class="footer-logo">
          <img :src="logoZapp" alt="Zapp" />
        </a>
        <p class="footer-desc">
          El marketplace de oficios que conecta a usuarios con
          profesionales verificados de su zona.
        </p>
      </div>

      <nav class="footer-cols">
        <div v-for="col in columns" :key="col.title" class="footer-col">
          <h4 class="footer-col-title">{{ col.title }}</h4>
          <ul>
            <li v-for="link in col.links" :key="link.label">
              <a :href="link.href">{{ link.label }}</a>
            </li>
          </ul>
        </div>
      </nav>
    </div>

    <div class="container footer-bottom">
      <span>© 2026 Zapp. Hecho en Argentina.</span>
      <span>Plomería · Electricidad · Carpintería · y más</span>
    </div>
  </footer>
</template>

<script setup>
import logoZapp from '../assets/imgs/logo/logo_zapp.png'

const columns = [
  {
    title: 'Producto',
    links: [
      { label: 'Cómo funciona', href: '#como-funciona' },
      { label: 'Garantías', href: '#garantias' },
      { label: 'Planes', href: '#' },
      { label: 'Preguntas frecuentes', href: '#' },
    ],
  },
  {
    title: 'Zapp',
    links: [
      { label: 'Sobre nosotros', href: '#' },
      { label: 'Trabajá con nosotros', href: '#' },
      { label: 'Contacto', href: '#' },
      { label: 'Prensa', href: '#' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Términos', href: '#' },
      { label: 'Privacidad', href: '#' },
      { label: 'Confianza y seguridad', href: '#' },
    ],
  },
]
</script>

<style scoped>
.site-footer {
  width: 100%;
  background: var(--footer-bg);
  color: rgba(255, 255, 255, 0.7);
  padding: 64px 0 32px;
}

.footer-top {
  display: flex;
  justify-content: space-between;
  gap: 3rem;
  flex-wrap: wrap;
  padding-bottom: 2.5rem;
}

.footer-brand {
  max-width: 320px;
}

.footer-logo img {
  height: 38px;
  width: auto;
  margin-bottom: 1.1rem;
}

.footer-desc {
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.92rem;
}

.footer-cols {
  display: flex;
  gap: 4rem;
  flex-wrap: wrap;
}

.footer-col-title {
  color: #fff;
  font-family: var(--font-text);
  font-weight: 700;
  font-size: 0.8rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: 1.1rem;
}

.footer-col ul {
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
}

.footer-col a {
  color: rgba(255, 255, 255, 0.68);
  font-size: 0.9rem;
  transition: color 0.2s ease;
}

.footer-col a:hover {
  color: #fff;
}

.footer-bottom {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
  padding-top: 1.75rem;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.55);
}

/* ============================================================
   Responsive
   ============================================================ */
@media (max-width: 720px) {
  .footer-cols {
    gap: 2.5rem;
  }
  .footer-bottom {
    flex-direction: column;
    text-align: center;
  }
}
</style>
