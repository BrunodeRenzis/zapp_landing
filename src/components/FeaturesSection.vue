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
      
      <template v-if="!isMobile">
        <FeatureItem
          v-for="item in features[activeTab]"
          :key="i"
          :itemIndex="i"
          :featImg="item.img"
          :featTitle="item.title"
          :featDescription="item.desc"
          :featItems="item.items"
          :featDirection="item.direction"
        />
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
        <SwiperSlide v-for="(item, i) in features[activeTab]" :key="i">
          <FeatureItem
            :itemIndex="i"
            :featImg="item.img"
            :featTitle="item.title"
            :featDescription="item.desc"
            :featItems="item.items"
          />
        </SwiperSlide>
      </Swiper>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { Swiper, SwiperSlide } from "swiper/vue";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import FeatureItem from "./FeatureItem.vue";

const modules = [Pagination];

const activeTab = ref("usuarios");

const isMobile = ref(false);
const checkBreakpoint = () => {
  isMobile.value = window.innerWidth <= 768;
};
onMounted(() => {
  checkBreakpoint();
  window.addEventListener("resize", checkBreakpoint);
});
onUnmounted(() => window.removeEventListener("resize", checkBreakpoint));

const features = {
  usuarios: [
    {
      title: "Funcionalidad 1",
      img: "https://picsum.photos/seed/feat11/560/360",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Vivamus luctus urna sed urna ultricies.",
      items: [
        "Lorem ipsum dolor",
        "Lorem ipsum dolor",
        "Lorem ipsum dolor",
        "Lorem ipsum dolor",
      ],
      direction: "right"
    },
    {
      title: "Funcionalidad 2",
      img: "https://picsum.photos/seed/feat22/560/360",
      desc: "Vivamus luctus urna sed urna ultricies ac tempor dui sagittis. Nam libero tempore cum soluta nobis eligendi optio cumque nihil impedit quo minus id quod maxime placeat.",
      items: [
        "Lorem ipsum dolor",
        "Lorem ipsum dolor",
        "Lorem ipsum dolor",
        "Lorem ipsum dolor",
      ],
      direction: "left"
    },
    {
      title: "Funcionalidad 3",
      img: "https://picsum.photos/seed/feat33/560/360",
      desc: "Curabitur pretium tincidunt lacus. Nulla gravida orci a odio et aliquam dignissim mattis. Sed vel purus ligula facilisis condimentum erat consectetur adipiscing.",
      items: [
        "Lorem ipsum dolor",
        "Lorem ipsum dolor",
        "Lorem ipsum dolor",
        "Lorem ipsum dolor",
      ],
      direction: "right"
    },
  ],
  profesionales: [
    {
      title: "Funcionalidad A",
      img: "https://picsum.photos/seed/featA/560/360",
      desc: "Lorem ipsum dolor sit amet para profesionales. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.",
      items: [
        "Lorem ipsum dolor",
        "Lorem ipsum dolor",
        "Lorem ipsum dolor",
        "Lorem ipsum dolor",
      ],
      direction: "right"
    },
    {
      title: "Funcionalidad B",
      img: "https://picsum.photos/seed/featB/560/360",
      desc: "Vivamus luctus urna sed urna ultricies ac tempor dui sagittis para profesionales. Nam libero tempore cum soluta nobis eligendi optio.",
      items: [
        "Lorem ipsum dolor",
        "Lorem ipsum dolor",
        "Lorem ipsum dolor",
        "Lorem ipsum dolor",
      ],
      direction: "left"
    },
    {
      title: "Funcionalidad C",
      img: "https://picsum.photos/seed/featC/560/360",
      desc: "Curabitur pretium tincidunt lacus para profesionales. Nulla gravida orci a odio et aliquam dignissim mattis condimentum erat.",
      items: [
        "Lorem ipsum dolor",
        "Lorem ipsum dolor",
        "Lorem ipsum dolor",
        "Lorem ipsum dolor",
      ],
      direction: "right"
    },
  ],
};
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

.tab-btn-left {
  border-radius: 15px 0 0 15px;
}
.tab-btn-right {
  border-radius: 0 15px 15px 0;
}

.tab-active {
  background-color: var(--highlight-clr) !important;
  color: var(--bg-clr);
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
  .feature-row {
    gap: 1.8rem;
  }

  .feature-row.reversed .feat-image {
    order: 2;
  }
  .feature-row.reversed .feat-content {
    order: 1;
  }

  .feat-image {
    height: 400px;
  }
  .feat-image img {
    height: 400px;
  }
  .feat-desc {
    font-size: 1rem;
  }
  .feat-list li {
    font-size: 1rem;
  }
  .feat-content {
    gap: 1rem;
  }
}

/* ── Mobile ── */
@media screen and (max-width: 768px) {
  .btns {
    justify-content: center;
  }

  .tab-btn-left,
  .tab-btn-right {
    padding: 5px 20px;
  }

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
