<template>
  <section id="funcionalidades" class="features-section">
    <div class="container">
      <div class="features-header">
        <h2 class="section-title">Funcionalidades clave</h2>
        <span class="features-badge">Funcionalidades</span>
      </div>

      <div
        v-for="(feat, i) in features"
        :key="i"
        class="feature-row"
        :class="{ reversed: i % 2 !== 0 }"
      >
        <div class="feat-image">
          <img :src="feat.img" :alt="feat.title" />
        </div>
        <div class="feat-content">
          <h3 class="feat-title">{{ feat.title }}</h3>
          <p class="feat-desc">{{ feat.desc }}</p>
          <ul class="feat-list">
            <li v-for="(item, j) in feat.items" :key="j">{{ item }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const features = [
  {
    title: 'Funcionalidad 1',
    img: 'https://picsum.photos/seed/feat11/560/360',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Vivamus luctus urna sed urna ultricies.',
    items: ['Lorem ipsum dolor', 'Lorem ipsum dolor', 'Lorem ipsum dolor', 'Lorem ipsum dolor']
  },
  {
    title: 'Funcionalidad 2',
    img: 'https://picsum.photos/seed/feat22/560/360',
    desc: 'Vivamus luctus urna sed urna ultricies ac tempor dui sagittis. Nam libero tempore cum soluta nobis eligendi optio cumque nihil impedit quo minus id quod maxime placeat.',
    items: ['Lorem ipsum dolor', 'Lorem ipsum dolor', 'Lorem ipsum dolor', 'Lorem ipsum dolor']
  },
  {
    title: 'Funcionalidad 3',
    img: 'https://picsum.photos/seed/feat33/560/360',
    desc: 'Curabitur pretium tincidunt lacus. Nulla gravida orci a odio et aliquam dignissim mattis. Sed vel purus ligula facilisis condimentum erat consectetur adipiscing.',
    items: ['Lorem ipsum dolor', 'Lorem ipsum dolor', 'Lorem ipsum dolor', 'Lorem ipsum dolor']
  }
]
</script>

<style scoped>
.features-section {
  padding: 5rem 0;
  background: #f5f3f0;
}

.features-header {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  margin-bottom: 3.5rem;
}

.features-badge {
  background: #D87D4A;
  color: white;
  padding: 5px 18px;
  border-radius: 20px;
  font-size: 0.82rem;
  font-weight: 600;
  letter-spacing: 0.3px;
}

.feature-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3.5rem;
  align-items: center;
  margin-bottom: 4.5rem;
}

.feature-row:last-child {
  margin-bottom: 0;
}

.feature-row.reversed .feat-image {
  order: 2;
}

.feature-row.reversed .feat-content {
  order: 1;
}

.feat-image img {
  width: 100%;
  height: 310px;
  object-fit: cover;
  border-radius: 18px;
  background: #ddd;
}

.feat-title {
  font-size: 1.35rem;
  font-weight: 700;
  color: #375B8B;
  margin-bottom: 1rem;
}

.feat-desc {
  font-size: 0.92rem;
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
  font-size: 0.9rem;
  color: #555;
  padding-left: 1.3rem;
  position: relative;
  line-height: 1.5;
}

.feat-list li::before {
  content: '•';
  color: #D87D4A;
  position: absolute;
  left: 0;
  font-size: 1.1rem;
  line-height: 1.3;
}

/* ── Tablet ── */
@media (max-width: 1024px) {
  .feature-row {
    grid-template-columns: 1fr;
    gap: 1.8rem;
    margin-bottom: 3.5rem;
  }
  /* On tablet always show image first, then text */
  .feature-row.reversed .feat-image { order: 0; }
  .feature-row.reversed .feat-content { order: 1; }

  .feat-image img {
    height: 240px;
  }
  .features-header {
    flex-wrap: wrap;
    gap: 1rem;
    margin-bottom: 2.5rem;
  }
}

/* ── Mobile ── */
@media (max-width: 768px) {
  .feature-row {
    gap: 1.4rem;
    margin-bottom: 3rem;
  }
  .feat-image img {
    height: 200px;
    border-radius: 12px;
  }
  .feat-title {
    font-size: 1.15rem;
  }
}
</style>
