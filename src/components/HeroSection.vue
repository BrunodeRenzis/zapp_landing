<template>
  <section id="inicio" class="hero-wrapper">
    <div class="container">
      <div class="hero-card">
        <div class="hero-text">
          <h1 class="arvo hero-title">ZAPP</h1>
          <p class="hero-desc">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Pellentesque habitant morbi tristique senectus et netus et malesuada
            fames ac turpis egestas. Vivamus luctus urna sed urna ultricies ac tempor
            dui sagittis. <a href="#quienes-somos" class="hero-link">Conectate aquí</a> y
            descubrí todo lo que Zapp tiene para ofrecerte.
          </p>
          <a href="#quienes-somos" class="btn-primary hero-cta">Leer más</a>
        </div>
        <figure class="hero-img-wrap">
          <picture>
            <source media="(max-width: 375px)" :srcset="HeroMockupMobile">
            <source media="(max-width: 768px)" :srcset="HeroMockupTablet">
            <img
              :src="HeroMockupdDesktop"
              alt="Zapp en tu celular"
              class="hero-phone"
            />
          </picture>
        </figure>
      </div>
    </div>
  </section>
</template>

<script setup>
import HeroMockupdDesktop from '../assets/imgs/hero/hero-mockup-desktop.png'
import HeroMockupTablet from '../assets/imgs/hero/hero-mockup-tablet.png'
import HeroMockupMobile from '../assets/imgs/hero/hero-mockup-mobile.png'

</script>

<style scoped>
.hero-wrapper {
  padding: 6.5rem 0 3rem;
  background: #f5f3f0;
}

.hero-card {
  background: linear-gradient(257.23deg, #F9EFE5 0.71%, #375B8B 102.19%);
  border-radius: 30px;
  padding: 3.5rem 4rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  min-height: 480px;
  overflow: hidden;
}

.hero-text {
  flex: 1;
  max-width: 520px;
}

.hero-title {
  font-size: 5.5rem;
  font-weight: 700;
  color: #fff;
  line-height: 1;
  margin-bottom: 1.4rem;
  letter-spacing: 3px;
  text-shadow: 0 2px 14px rgba(0, 0, 0, 0.18);
}

.hero-desc {
  color: rgba(255, 255, 255, 0.92);
  font-size: 0.97rem;
  line-height: 1.8;
  margin-bottom: 2rem;
}

.hero-link {
  color: #F9EFE5;
  font-weight: 700;
  text-decoration: underline;
}

.hero-cta {
  font-size: 1rem;
  padding: 13px 36px;
}

.hero-img-wrap {
  flex: 0 0 auto;
  display: flex;
  align-items: flex-end;
  align-self: flex-end;
}

.hero-phone {
  height: 420px;
  width: auto;
  border-radius: 22px;
  box-shadow: 0 24px 70px rgba(0, 0, 0, 0.28);
  object-fit: cover;
}

/* ── Tablet ── */
@media (max-width: 1024px) {
  .hero-card {
    padding: 2.8rem 2.5rem;
    min-height: 400px;
  }
  .hero-title {
    font-size: 4rem;
  }
  .hero-phone {
    height: 320px;
  }
}

/* ── Mobile ── */
@media (max-width: 768px) {
  .hero-wrapper {
    padding: 5.5rem 0 2rem;
  }
  .hero-card {
    flex-direction: column;
    padding: 2.2rem 1.8rem 0;
    text-align: center;
    min-height: auto;
    gap: 0;
  }
  .hero-text {
    max-width: 100%;
  }
  .hero-title {
    font-size: 3.2rem;
    margin-bottom: 1rem;
  }
  .hero-desc {
    font-size: 0.9rem;
    margin-bottom: 1.6rem;
  }
  .hero-img-wrap {
    align-self: center;
    width: 100%;
    justify-content: center;
  }
  .hero-phone {
    height: 240px;
    border-radius: 18px 18px 0 0;
    box-shadow: 0 -10px 40px rgba(0, 0, 0, 0.15);
  }
}
</style>
