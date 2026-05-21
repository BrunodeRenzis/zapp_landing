<script setup>
import ProfessionalsBanner from "../assets/imgs/impulsar-proyecto/banner-profesionales.jpg";
import UsersBanner from "../assets/imgs/impulsar-proyecto/banner-users.jpg";
import CTAItem from "./CTAItem.vue";

const ctaItems = [
  {
    ctaTitle: "Profesionales",
    ctaDescription: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.Pellentesque habitant morbi tristique senectus et netus et malesuadafames ac turpis egestas. Vivamus luctus urna sed urna ultricies ac tempordui sagittis elementum. Nam libero tempore cum soluta nobis.",
    ctaTextBtn: "Quiero ser profesional",
    bgClr: "linear-gradient(to top, rgba(55, 91, 139, 0.92) 0%, rgba(55, 91, 139, 0.55) 100%)" ,
    img: ProfessionalsBanner,
    btnClr: "var(--titles-clr)"
  },
  {
    ctaTitle: "Usuarios",
    ctaDescription: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.Pellentesque habitant morbi tristique senectus et netus et malesuadafames ac turpis egestas. Vivamus luctus urna sed urna ultricies ac tempordui sagittis elementum. Nam libero tempore cum soluta nobis.",
    ctaTextBtn: "Quiero solucionar mi problema",
    bgClr: "linear-gradient(to top, rgba(216, 125, 74, 0.92) 0%, rgba(216, 125, 74, 0.55) 100%)" ,
    img: UsersBanner,
    btnClr: "var(--action-clr)"
  }
]
</script>

<template>
  <section id="cta" class="cta-section">
    <div class="container">
      <h2 class="section-title">¡Ayudanos a impulsar el proyecto!</h2>
      <div class="cta-cards">
        <CTAItem v-for="(item, i) in ctaItems" 
          :key="i"
          :ctaTitle="item.ctaTitle"
          :ctaDescription="item.ctaDescription"
          :ctaTextBtn="item.ctaTextBtn"
          :bgClr="item.bgClr"
          :img="item.img"
          :btnClr="item.btnClr"
          />
      </div>
    </div>
  </section>
</template>

<style scoped>
.cta-section {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  padding-top: 5rem;
}

.cta-section .container {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  gap: 2rem;
}

.cta-heading {
  margin-bottom: 2.5rem;
}

.cta-cards {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
}

@media screen and (max-width: 768px) {
  .cta-cards {
    grid-template-columns: 1fr;
  }
}
</style>
