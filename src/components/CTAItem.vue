<template>
  <div class="cta-card card-pro">
    <img :src="img" :alt="`Imagen de ${ctaTitle}`" class="card-bg" />
    <div class="card-overlay" :style="{background: bgClr}"></div>
    <div class="card-body">
      <h3 class="card-title">{{ ctaTitle }}</h3>
      <p class="card-text">
        {{ ctaDescription }}
      </p>
      <button class="card-btn" :style="{color: btnClr}">{{ ctaTextBtn }}</button>
    </div>
  </div>
</template>

<script setup>
defineProps({
    ctaTitle: String,
    ctaDescription: String,
    ctaTextBtn: String,
    bgClr: String,
    img: String,
    btnClr: String
})
</script>

<style scoped>
.cta-card {
  position: relative;
  min-height: 380px;
  border-radius: 18px;
  overflow: hidden;
  display: flex;
  align-items: flex-end;
}

.card-bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.card-overlay {
  position: absolute;
  inset: 0;
  z-index: 1;
}

.overlay-blue {
  background: linear-gradient(
    to top,
    rgba(55, 91, 139, 0.92) 0%,
    rgba(55, 91, 139, 0.55) 100%
  );
}

.overlay-orange {
  background: linear-gradient(
    to top,
    rgba(216, 125, 74, 0.92) 0%,
    rgba(216, 125, 74, 0.55) 100%
  );
}

.card-body {
  position: relative;
  z-index: 2;
  padding: 2.2rem 2.5rem;
  color: var(--bg-clr);
  width: 100%;
}

.card-title {
  color: var(--bg-clr);
  font-size: 1.6rem;
  font-weight: 700;
  margin-bottom: 0.9rem;
}

.card-text {
  font-size: 0.88rem;
  line-height: 1.75;
  margin-bottom: 1.6rem;
  opacity: 0.95;
  color: var(--bg-clr);
}

.card-btn {
  background: var(--bg-clr);
  color: #375b8b;
  border: none;
  padding: 11px 30px;
  border-radius: 30px;
  font-family: "Montserrat", sans-serif;
  font-weight: 700;
  font-size: 0.9rem;
  cursor: pointer;
  transition:
    background-color 0.2s,
    transform 0.2s;
}

.card-user .card-btn {
  color: #d87d4a;
}

.card-btn:hover {
  background: #f0f0f0;
  transform: translateY(-2px);
}

@media screen and (max-width: 1024px) {
  .cta-card {
    min-height: 320px;
  }
  .card-body {
    padding: 1.8rem 2rem;
  }
}

@media screen and (max-width: 768px) {
  .cta-card {
    min-height: 300px;
  }
  .card-title {
    font-size: 1.3rem;
  }
  .card-text {
    font-size: 0.85rem;
  }
}
</style>
