<template>
  <footer class="site-footer">
    <div class="container footer-inner">
      <a href="#inicio" class="footer-logo">
        <span class="arvo footer-z">Z</span><span class="arvo footer-app">APP</span>
      </a>
      <p class="footer-copy">Zapp &copy; 2026, Todos los derechos reservados</p>
      <div class="footer-socials">
        <a href="#" aria-label="Facebook" title="Facebook">
          <i class="fab fa-facebook-f"></i>
        </a>
        <a href="#" aria-label="Instagram" title="Instagram">
          <i class="fab fa-instagram"></i>
        </a>
        <a href="#" aria-label="Twitter / X" title="Twitter / X">
          <i class="fab fa-x-twitter"></i>
        </a>
        <a href="#" aria-label="LinkedIn" title="LinkedIn">
          <i class="fab fa-linkedin-in"></i>
        </a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  background: #375B8B;
  padding: 1.8rem 0;
}

.footer-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.footer-logo {
  text-decoration: none;
  display: flex;
  align-items: baseline;
}

.footer-z {
  font-size: 1.7rem;
  font-weight: 700;
  color: #D87D4A;
  line-height: 1;
}

.footer-app {
  font-size: 1.7rem;
  font-weight: 700;
  color: #fff;
  line-height: 1;
}

.footer-copy {
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.85rem;
}

.footer-socials {
  display: flex;
  gap: 1rem;
}

.footer-socials a {
  color: rgba(255, 255, 255, 0.8);
  font-size: 1.1rem;
  text-decoration: none;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.2s, border-color 0.2s;
}

.footer-socials a:hover {
  color: #D87D4A;
  border-color: #D87D4A;
}

/* ── Tablet ── */
@media (max-width: 1024px) {
  .footer-copy {
    font-size: 0.8rem;
  }
}

/* ── Mobile ── */
@media (max-width: 768px) {
  .footer-inner {
    flex-direction: column;
    gap: 1.2rem;
    text-align: center;
  }
  .footer-logo {
    justify-content: center;
  }
}
</style>
