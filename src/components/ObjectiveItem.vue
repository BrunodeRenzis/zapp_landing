<template>
  <div class="objective-card">
    <h2 class="subtitle-item">{{ title }}</h2>
    <div class="container-img-text">
      <figure class="container-img">
        <picture>
          <source media="(max-width: 768px)" :srcset="imgTablet" />
          <source media="(max-width: 375px)" :srcset="imgMobile" />
          <img :src="imgDesktop" :alt="title" class="obj-img" />
        </picture>
      </figure>
      <p class="obj-text">{{ text }}</p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: String,
  imgDesktop: String,
  imgTablet: String,
  imgMobile: String,
  text: String,
});
</script>

<style scoped>
.objective-card {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-width: 360px;
  margin: auto;
}

.obj-img {
  width: 100%;
  height: 190px;
  object-fit: cover;
  border-radius: 12px;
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
  font-size: 1rem;
  color: var(--text-clr);
  text-align: left;
}

@media screen and (max-width: 1200px) {
  .objective-card {
    max-width: 320px;
  }
}

@media screen and (max-width: 1024px) {
  .objective-card {
    max-width: 330px;
  }
}

@media screen and (max-width: 768px) {
  .objective-card {
    max-width: 300px;
  }
}

@media screen and (max-width: 375px) {
  .objective-card {
    max-width: 260px;
  }
}
</style>
