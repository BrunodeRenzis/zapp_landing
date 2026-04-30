<template>
  <section id="objetivos" class="objectives-section">
    <div class="container">
      <h2 class="section-title text-center">Nuestros objetivos</h2>
      <div class="objectives-grid">
        <div class="objective-card" v-for="(obj, i) in objectives" :key="i">
          <h3 class="obj-title">{{ obj.title }}</h3>
          <div class="container-img-text">
            <figure class="container-img">
              <picture>
                <source media="(max-width: 768px)" :srcset="obj.imgTablet">
                <source media="(max-width: 375px)" :srcset="obj.imgMobile">
                <img :src="obj.imgDesktop" :alt="obj.title" class="obj-img" />
              </picture>
            </figure>
            <p class="obj-text">{{ obj.text }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import Objetivo1Mobile from '../assets/imgs/nuestros-objetivos/objetivo1-mobile.png'
import Objetivo1Tablet from '../assets/imgs/nuestros-objetivos/objetivo1-tablet.png'
import Objetivo1Desktop from '../assets/imgs/nuestros-objetivos/objetivo1-desktop.png'

import Objetivo2Mobile from '../assets/imgs/nuestros-objetivos/objetivo2-mobile.png'
import Objetivo2Tablet from '../assets/imgs/nuestros-objetivos/objetivo2-tablet.png'
import Objetivo2Desktop from '../assets/imgs/nuestros-objetivos/objetivo2-desktop.png'

import Objetivo3Mobile from '../assets/imgs/nuestros-objetivos/objetivo3-mobile.png'
import Objetivo3Tablet from '../assets/imgs/nuestros-objetivos/objetivo3-tablet.png'
import Objetivo3Desktop from '../assets/imgs/nuestros-objetivos/objetivo3-desktop.png'

const objectives = [
  {
    title: 'Objetivo 1',
    imgMobile: Objetivo1Mobile,
    imgTablet: Objetivo1Tablet,
    imgDesktop: Objetivo1Desktop,
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas consectetur.'
  },
  {
    title: 'Objetivo 2',
    imgMobile: Objetivo2Mobile,
    imgTablet: Objetivo2Tablet,
    imgDesktop: Objetivo2Desktop,
    text: 'Vivamus luctus urna sed urna ultricies ac tempor dui sagittis. Nam libero tempore cum soluta nobis eligendi optio cumque nihil impedit facilisis.'
  },
  {
    title: 'Objetivo 3',
    imgMobile: Objetivo3Mobile,
    imgTablet: Objetivo3Tablet,
    imgDesktop: Objetivo3Desktop,
    text: 'Curabitur pretium tincidunt lacus. Nulla gravida orci a odio et aliquam dignissim mattis. Sed vel purus ligula facilisis condimentum erat.'
  }
]
</script>

<style scoped>
.objectives-section {
  padding: 5rem 0;
  background: #f5f3f0;
}

.objectives-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2.5rem;
  margin-top: 0.5rem;
}

.objective-card {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.obj-img {
  width: 100%;
  height: 190px;
  object-fit: cover;
  border-radius: 12px;
}

.obj-title {
  font-size: 1.1rem;
  font-weight: 700;
  color: #375B8B;
}

.container-img-text {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  gap: .8rem;
}

.container-img-text .container-img {
  width: 100%;
}

.container-img img {
  width: 100%;
  height: 100%;
  object-fit: fill;
}

.obj-text {
  font-size: 0.9rem;
  color: #666;
  line-height: 1.7;
}

/* ── Tablet ── */
@media (max-width: 1024px) {
  .objectives-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 2rem;
  }
  .objectives-grid .objective-card:last-child {
    grid-column: 1 / -1;
    max-width: 360px;
    margin: 0 auto;
  }
}

/* ── Mobile ── */
@media (max-width: 768px) {
  .objectives-grid {
    grid-template-columns: 1fr;
  }
  .objectives-grid .objective-card:last-child {
    grid-column: auto;
    max-width: 100%;
    margin: 0;
  }
}
</style>
