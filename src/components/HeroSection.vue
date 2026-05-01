<template>
  <section id="inicio" class="hero-wrapper">
    <div class="container">
      <div class="hero-card">
        <div class="hero-text">
          <h1 class="arvo hero-title">
            <div
              class="logo-zapp"
              :style="{ backgroundImage: `url(${logoZappHero})` }"
            ></div>
            APP
          </h1>
          <p class="hero-desc">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Pellentesque habitant morbi tristique senectus et netus et malesuada
            fames ac turpis egestas. Vivamus luctus urna sed urna ultricies ac
            tempor dui sagittis.
          </p>
          <a href="#quienes-somos" class="hero-cta">Ver más</a>
        </div>
        <figure class="hero-img-wrap">
          <picture>
            <source media="(max-width: 375px)" :srcset="HeroMockupMobile" />
            <source media="(max-width: 1024px)" :srcset="HeroMockupTablet" />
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
import HeroMockupdDesktop from "../assets/imgs/hero/hero-mockup-desktop.png";
import HeroMockupTablet from "../assets/imgs/hero/hero-mockup-tablet.png";
import HeroMockupMobile from "../assets/imgs/hero/hero-mockup-mobile.png";
import logoZappHero from "../assets/imgs/hero/logo-zapp-hero.png";
</script>

<style scoped>
.logo-zapp {
  width: 124px;
  height: 75px;
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
  display: inline-block;
}

.hero-wrapper {
  width: 100%;
  height: 680px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.hero-wrapper .container {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.hero-card {
  width: 100%;
  height: 100%;
  background: linear-gradient(257.23deg, #f9efe5 0.71%, #375b8b 102.19%);
  border-radius: 30px;

  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  min-height: 480px;
  overflow: hidden;
  position: relative;
}

.hero-text {
  flex: 1;
  max-width: 520px;
  margin-left: 130px;
}

.hero-title {
  font-size: 5.5rem;
  font-weight: 700;
  color: var(--text-clr);
  margin-bottom: 1.4rem;
}

.hero-desc {
  color: var(--text-clr);
  font-size: 1.25rem;
  margin-bottom: 2rem;
}

.hero-link {
  color: #f9efe5;
  font-weight: 700;
  text-decoration: underline;
}

.hero-cta {
  font-size: 1.25rem;
  padding: 13px 36px;
  border-radius: 10px;
  background-color: var(--action-clr);
  color: var(--bg-clr);
  text-decoration: none;
  transition: 0.2s all ease-in-out;
}

.hero-cta:hover {
  background-color: var(--action-hover);
}

.hero-img-wrap {
  position: relative;
  bottom: -40px;
  left: 32px;
}

.hero-phone {
  width: 100%;
  object-fit: cover;
}

@media screen and (max-width: 1230px) {
  .hero-text {
    max-width: 520px;
    margin-left: 30px;
  }

  .hero-desc {
    font-size: 1rem;
  }

  .hero-title {
    font-size: 4rem;
  }
}

/* ── Tablet ── */
@media (max-width: 1024px) {
  .hero-card {
    padding: 2.8rem 2.5rem;
    min-height: 400px;
    flex-direction: column;
    gap: 3rem;
  }
  .hero-title {
    font-size: 5rem;
  }
  .hero-phone {
    height: 320px;
  }

  .hero-text {
    margin-left: 0;
  }

  .hero-cta {
    font-size: 1.25rem;
  }

  .hero-img-wrap {
    position: static;
    bottom: unset;
    left: unset;
  }

  .hero-img-wrap img {
    height: auto;
  }

  .hero-wrapper {
    height: auto;
  }

  .hero-desc {
    font-size: 1.24rem;
  }
}

/* ── Mobile ── */
@media (max-width: 768px) {

  .hero-card {
    flex-direction: column;
    padding: 2.2rem 1.8rem 0;
    min-height: auto;
    gap: 2rem;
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

  .hero-cta {
    font-size: 1rem;
  }

  .hero-desc {
    margin-bottom: 2rem;
  }
}
</style>
