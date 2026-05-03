<template>
  <section id="objetivos" class="objectives-section">
    <div class="container">
      <h2 class="section-title text-center">Nuestros objetivos</h2>
      <Swiper
        v-if="!isDesktop"
        :modules="modules"
        :pagination="{ clickable: true }"
        :centered-slides="true"
        :breakpoints="{
          0: { slidesPerView: 1.5, spaceBetween: 16 },
          480: { slidesPerView: 1.5, spaceBetween: 20 },
          700: { slidesPerView: 1.8, spaceBetween: 24 },
          768: { slidesPerView: 1.9, spaceBetween: 24 },
        }"
        class="objectives-swiper"
      >
        <SwiperSlide v-for="(objective, i) in objectives" :key="i">
          <ObjectiveItem
            :title="objective.title"
            :imgDesktop="objective.imgDesktop"
            :imgTablet="objective.imgTablet"
            :imgMobile="objective.imgMobile"
            :text="objective.text"
          />
        </SwiperSlide>
      </Swiper>
      <div v-else class="objectives-grid">
        <ObjectiveItem
          v-for="(objective, i) in objectives"
          :key="i"
          :title="objective.title"
          :imgDesktop="objective.imgDesktop"
          :imgTablet="objective.imgTablet"
          :imgMobile="objective.imgMobile"
          :text="objective.text"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
import Objetivo1Mobile from "../assets/imgs/nuestros-objetivos/objetivo1-mobile.png";
import Objetivo1Tablet from "../assets/imgs/nuestros-objetivos/objetivo1-tablet.png";
import Objetivo1Desktop from "../assets/imgs/nuestros-objetivos/objetivo1-desktop.png";

import Objetivo2Mobile from "../assets/imgs/nuestros-objetivos/objetivo2-mobile.png";
import Objetivo2Tablet from "../assets/imgs/nuestros-objetivos/objetivo2-tablet.png";
import Objetivo2Desktop from "../assets/imgs/nuestros-objetivos/objetivo2-desktop.png";

import Objetivo3Mobile from "../assets/imgs/nuestros-objetivos/objetivo3-mobile.png";
import Objetivo3Tablet from "../assets/imgs/nuestros-objetivos/objetivo3-tablet.png";
import Objetivo3Desktop from "../assets/imgs/nuestros-objetivos/objetivo3-desktop.png";

import ObjectiveItem from "./ObjectiveItem.vue";

import { ref, onMounted, onUnmounted } from "vue";
import { Swiper, SwiperSlide } from "swiper/vue";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const objectives = [
  {
    title: "Objetivo 1",
    imgMobile: Objetivo1Mobile,
    imgTablet: Objetivo1Tablet,
    imgDesktop: Objetivo1Desktop,
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas consectetur.",
  },
  {
    title: "Objetivo 2",
    imgMobile: Objetivo2Mobile,
    imgTablet: Objetivo2Tablet,
    imgDesktop: Objetivo2Desktop,
    text: "Vivamus luctus urna sed urna ultricies ac tempor dui sagittis. Nam libero tempore cum soluta nobis eligendi optio cumque nihil impedit facilisis.",
  },
  {
    title: "Objetivo 3",
    imgMobile: Objetivo3Mobile,
    imgTablet: Objetivo3Tablet,
    imgDesktop: Objetivo3Desktop,
    text: "Curabitur pretium tincidunt lacus. Nulla gravida orci a odio et aliquam dignissim mattis. Sed vel purus ligula facilisis condimentum erat.",
  },
];

const modules = [Pagination];

const isDesktop = ref(false);
const checkBreakpoint = () => {
  isDesktop.value = window.innerWidth >= 1024;
};

onMounted(() => {
  checkBreakpoint();
  window.addEventListener("resize", checkBreakpoint);
});

onUnmounted(() => window.removeEventListener("resize", checkBreakpoint));
</script>

<style scoped>
.objectives-section {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.objectives-section .container {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  gap: 2rem;
}

.objectives-grid {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: row;
  width: 100%;
  gap: 20px;
}

.objectives-swiper {
  width: 100%;
  padding-bottom: 2.5rem;
}

.objectives-swiper :deep(.swiper-pagination-bullet) {
  background: #c27141;
  opacity: 1;
  width: 10px;
  height: 10px;
}

.objectives-swiper :deep(.swiper-pagination-bullet-active) {
  background: #d87d4a;
}
</style>
