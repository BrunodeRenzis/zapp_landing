<template>
  <footer class="site-footer">
    <div class="container footer-top">
      <div class="footer-brand">
        <a href="#inicio" class="footer-logo" aria-label="Zapp, ir al inicio">
          <BrandLogo :size="32" claro />
        </a>
        <p class="footer-desc">
          El marketplace de oficios que conecta a clientes con
          profesionales verificados de su zona.
        </p>
      </div>

      <nav class="footer-cols" aria-label="Pie de página">
        <div v-for="col in columns" :key="col.title" class="footer-col">
          <h2 class="footer-col-title">{{ col.title }}</h2>
          <ul>
            <li v-for="link in col.links" :key="link.label">
              <a :href="link.href" v-bind="externalAttrs(link.href)">{{ link.label }}</a>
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
import BrandLogo from './BrandLogo.vue'
import { LINKS, isExternal } from '../config'

const externalAttrs = (href) => (isExternal(href) ? { target: '_blank', rel: 'noopener' } : {})

const columns = [
  {
    title: 'Producto',
    links: [
      { label: 'Cómo funciona', href: '#como-funciona' },
      { label: 'Rubros', href: '#rubros' },
      { label: 'Garantías', href: '#garantias' },
      { label: 'Ingresar a la app', href: LINKS.ingresar },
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
  background: var(--dark);
  color: rgba(255, 255, 255, 0.72);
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

.footer-logo {
  display: inline-flex;
  margin-bottom: 1rem;
}

.footer-desc {
  font-size: 0.92rem;
}

.footer-cols {
  display: flex;
  gap: 4.5rem;
  flex-wrap: wrap;
}

.footer-col-title {
  color: var(--blanco);
  font-family: var(--font-title);
  font-size: 1rem;
  margin-bottom: 1rem;
}

.footer-col ul {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.footer-col a {
  font-size: 0.92rem;
  transition: color 0.2s ease;
}

.footer-col a:hover {
  color: var(--blanco);
}

.footer-bottom {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
  padding-top: 1.75rem;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.6);
}

@media (max-width: 720px) {
  .footer-cols {
    gap: 2.5rem;
  }
  .footer-bottom {
    flex-direction: column;
  }
}
</style>
