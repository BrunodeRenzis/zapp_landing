<template>
  <section id="inicio" class="hero-wrapper">
    <div class="container">
      <div class="hero-card">
        <div class="hero-text">
<<<<<<< HEAD

          <h1 class="arvo hero-title">
                       <svg width="70" height="70" viewBox="0 0 741 762" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M145.673 107.326L108.85 147.197C98.3008 158.62 80.7723 160.09 68.4684 150.583L25.921 117.708C11.9885 106.942 10.2788 86.5494 22.2244 73.6147L81.3009 9.64624C86.9799 3.49702 94.9697 0 103.34 0H579.75C590.831 0 601.009 6.10769 606.222 15.8851L649.835 97.6794L679.474 153.267C684.178 162.089 684.178 172.674 679.474 181.496L475.624 563.812C471.816 570.954 465.284 576.254 457.511 578.509L424.051 588.217C410.426 592.17 395.894 586.039 389.219 573.52L371.933 541.101C367.23 532.279 367.23 521.693 371.933 512.871L518.983 237.084L548.622 181.496C553.326 172.674 553.326 162.089 548.622 153.267L527.453 113.564C522.24 103.787 512.061 97.6794 500.981 97.6794H167.712C159.341 97.6794 151.352 101.176 145.673 107.326Z" fill="#FEBD00"/>
          <path d="M595.327 654.674L632.15 614.803C642.699 603.38 660.228 601.91 672.532 611.417L715.079 644.292C729.012 655.058 730.721 675.451 718.776 688.385L659.699 752.354C654.02 758.503 646.03 762 637.66 762H161.25C150.169 762 139.991 755.892 134.778 746.115L91.165 664.321L61.526 608.733C56.8221 599.911 56.8221 589.326 61.526 580.504L265.376 198.188C269.184 191.046 275.716 185.746 283.489 183.491L316.949 173.783C330.574 169.83 345.106 175.961 351.781 188.48L369.067 220.899C373.77 229.721 373.77 240.307 369.067 249.129L222.017 524.916L192.378 580.504C187.674 589.326 187.674 599.911 192.378 608.733L213.547 648.436C218.76 658.213 228.939 664.321 240.019 664.321H573.288C581.659 664.321 589.648 660.824 595.327 654.674Z" fill="#1E2A35"/>
        </svg>
=======
          <h1 class="arvo hero-title">
            <div
              class="logo-zapp"
              :style="{ backgroundImage: `url(${logoZappHero})` }"
            ></div>
>>>>>>> d3384a2149a1ef0eab2223f73286f94cc7c3bf7d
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
