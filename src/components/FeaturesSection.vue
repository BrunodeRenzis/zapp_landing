<template>
  <section id="funcionalidades" class="features-section">
    <div class="container">
      <div class="features-header">
        <h2 class="section-title">Funcionalidades clave</h2>
      </div>

      <!-- Tabs -->
      <div class="btns">
        <div class="container-btns">
          <button
            class="tab-btn-left"
            :class="{ 'tab-active': activeTab === 'usuarios' }"
            @click="activeTab = 'usuarios'"
          >
            Usuarios
          </button>
          <button
            class="tab-btn-right"
            :class="{ 'tab-active': activeTab === 'profesionales' }"
            @click="activeTab = 'profesionales'"
          >
            Profesionales
          </button>
        </div>
      </div>

      <!-- TODO Agregar componente de funcionalidad -->
      <template v-if="!isMobile">
        <div
          v-for="(feat, i) in features[activeTab]"
          :key="i"
          class="feature-row"
          :class="{ reversed: i % 2 !== 0 }"
        >
          <figure class="feat-image">
            <img :src="feat.img" :alt="feat.title" />
          </figure>
          <div class="feat-content">
            <h2 class="bigger-subtitle">{{ feat.title }}</h2>
            <div class="container-content">
              <p class="feat-desc">{{ feat.desc }}</p>
              <ul class="feat-list">
                <li v-for="(item, j) in feat.items" :key="j">{{ item }}</li>
              </ul>
            </div>
          </div>
        </div>
      </template>

      <Swiper
        v-else
        :modules="modules"
        :pagination="{ clickable: true }"
        :slides-per-view="1.15"
        :space-between="16"
        :centered-slides="true"
        class="features-swiper"
      >
        <SwiperSlide v-for="(feat, i) in features[activeTab]" :key="i">
          <div class="feat-card">
            <figure class="feat-image">
              <img :src="feat.img" :alt="feat.title" />
            </figure>
            <div class="feat-content">
              <h2 class="bigger-subtitle">{{ feat.title }}</h2>
              <div class="container-content">
                <p class="feat-desc">{{ feat.desc }}</p>
                <ul class="feat-list">
                  <li v-for="(item, j) in feat.items" :key="j">{{ item }}</li>
                </ul>
              </div>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>

    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

const modules = [Pagination]

const activeTab = ref('usuarios')

const isMobile = ref(false)
const checkBreakpoint = () => { isMobile.value = window.innerWidth <= 768 }
onMounted(() => { checkBreakpoint(); window.addEventListener('resize', checkBreakpoint) })
onUnmounted(() => window.removeEventListener('resize', checkBreakpoint))

const features = {
  usuarios: [
    {
      title: 'Funcionalidad 1',
      img: 'https://picsum.photos/seed/feat11/560/360',
      desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Vivamus luctus urna sed urna ultricies.',
      items: ['Lorem ipsum dolor', 'Lorem ipsum dolor', 'Lorem ipsum dolor', 'Lorem ipsum dolor'],
    },
    {
      title: 'Funcionalidad 2',
      img: 'https://picsum.photos/seed/feat22/560/360',
      desc: 'Vivamus luctus urna sed urna ultricies ac tempor dui sagittis. Nam libero tempore cum soluta nobis eligendi optio cumque nihil impedit quo minus id quod maxime placeat.',
      items: ['Lorem ipsum dolor', 'Lorem ipsum dolor', 'Lorem ipsum dolor', 'Lorem ipsum dolor'],
    },
    {
      title: 'Funcionalidad 3',
      img: 'https://picsum.photos/seed/feat33/560/360',
      desc: 'Curabitur pretium tincidunt lacus. Nulla gravida orci a odio et aliquam dignissim mattis. Sed vel purus ligula facilisis condimentum erat consectetur adipiscing.',
      items: ['Lorem ipsum dolor', 'Lorem ipsum dolor', 'Lorem ipsum dolor', 'Lorem ipsum dolor'],
    },
  ],
  profesionales: [
    {
      title: 'Funcionalidad A',
      img: 'https://picsum.photos/seed/featA/560/360',
      desc: 'Lorem ipsum dolor sit amet para profesionales. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.',
      items: ['Lorem ipsum dolor', 'Lorem ipsum dolor', 'Lorem ipsum dolor', 'Lorem ipsum dolor'],
    },
    {
      title: 'Funcionalidad B',
      img: 'https://picsum.photos/seed/featB/560/360',
      desc: 'Vivamus luctus urna sed urna ultricies ac tempor dui sagittis para profesionales. Nam libero tempore cum soluta nobis eligendi optio.',
      items: ['Lorem ipsum dolor', 'Lorem ipsum dolor', 'Lorem ipsum dolor', 'Lorem ipsum dolor'],
    },
    {
      title: 'Funcionalidad C',
      img: 'https://picsum.photos/seed/featC/560/360',
      desc: 'Curabitur pretium tincidunt lacus para profesionales. Nulla gravida orci a odio et aliquam dignissim mattis condimentum erat.',
      items: ['Lorem ipsum dolor', 'Lorem ipsum dolor', 'Lorem ipsum dolor', 'Lorem ipsum dolor'],
    },
  ],
}
</script>

<style scoped>
.features-section {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.features-section .container {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  gap: 2.5rem;
}

.features-header {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1.5rem;
  width: 100%;
}

/* Tabs */
.btns {
  width: 100%;
  display: flex;
  justify-content: flex-end;
  align-items: center;
}

.container-btns {
  border-radius: 15px;
  background-color: var(--action-clr);
  padding: 5px;
}

.tab-btn-left,
.tab-btn-right {
  font-size: 0.875rem;
  padding: 10px 20px;
  background-color: #deac22;
  color: var(--text-clr);
  border: none;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.tab-btn-left  { border-radius: 15px 0 0 15px; }
.tab-btn-right { border-radius: 0 15px 15px 0; }

.tab-active {
  background-color: var(--highlight-clr) !important;
  color: var(--bg-clr);
}

/* Feature rows (desktop/tablet) */
.feature-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3.5rem;
  align-items: center;
}

.feature-row.reversed .feat-image { order: 2; }
.feature-row.reversed .feat-content { order: 1; }

.feat-content {
  width: 100%;
  display: flex;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 1.5rem;
  flex-direction: column;
}

.feat-image {
  width: 100%;
  height: 600px;
}

.feat-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 18px;
}

.feat-desc {
  font-size: 1.25rem;
  color: #666;
  line-height: 1.75;
  margin-bottom: 1.3rem;
}

.feat-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}

.feat-list li {
  font-size: 1.25rem;
  color: #555;
  padding-left: 1.3rem;
  position: relative;
  line-height: 1.5;
}

.feat-list li::before {
  content: '•';
  color: #d87d4a;
  position: absolute;
  left: 0;
  font-size: 1.1rem;
  line-height: 1.3;
}

/* Swiper */
.features-swiper {
  width: 100%;
  padding-bottom: 2.5rem;
}

.features-swiper :deep(.swiper-pagination-bullet) {
  background: #c27141;
  opacity: 1;
  width: 10px;
  height: 10px;
}

.features-swiper :deep(.swiper-pagination-bullet-active) {
  background: #d87d4a;
}

.features-swiper :deep(.swiper-slide) {
  display: flex;
  justify-content: center;
}

.feat-card {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
}

.feat-card .feat-image {
  height: 220px;
}

/* ── Tablet ── */
@media screen and (max-width: 1024px) {
  .feature-row { gap: 1.8rem; }

  .feature-row.reversed .feat-image { order: 2; }
  .feature-row.reversed .feat-content { order: 1; }

  .feat-image { height: 400px; }
  .feat-image img { height: 400px; }
  .feat-desc { font-size: 1rem; }
  .feat-list li { font-size: 1rem; }
  .feat-content { gap: 1rem; }
}

/* ── Mobile ── */
@media screen and (max-width: 768px) {
  .btns { justify-content: center; }

  .tab-btn-left,
  .tab-btn-right { padding: 5px 20px; }

  .feat-card {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
}

.feat-card .feat-image {
  height: 100%;
}
}
</style>