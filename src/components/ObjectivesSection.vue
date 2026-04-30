<template>
  <section id="objetivos" class="objectives-section">
    <div class="container">
      <h2 class="section-title text-center">Nuestros objetivos</h2>
      <div class="objectives-grid">
        <div class="objective-card" v-for="(obj, i) in objectives" :key="i">
          <img :src="obj.img" :alt="obj.title" class="obj-img" />
          <h3 class="obj-title">{{ obj.title }}</h3>
          <p class="obj-text">{{ obj.text }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const objectives = [
  {
    title: 'Objetivo 1',
    img: 'https://picsum.photos/seed/obj11/360/200',
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas consectetur.'
  },
  {
    title: 'Objetivo 2',
    img: 'https://picsum.photos/seed/obj22/360/200',
    text: 'Vivamus luctus urna sed urna ultricies ac tempor dui sagittis. Nam libero tempore cum soluta nobis eligendi optio cumque nihil impedit facilisis.'
  },
  {
    title: 'Objetivo 3',
    img: 'https://picsum.photos/seed/obj33/360/200',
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
