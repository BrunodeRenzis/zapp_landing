<template>
  <div
    class="feature-row"
    :class="{ reversed: featDirection == 'left' }"
  >
    <figure class="feat-image">
      <img :src="featImg" :alt="featTitle" />
    </figure>
    <div class="feat-content">
      <h2 class="bigger-subtitle">{{ featTitle }}</h2>
      <div class="container-content">
        <p class="feat-desc">{{ featDescription }}</p>
        <ul class="feat-list">
          <li v-for="(item, j) in featItems" :key="j">{{ item }}</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
    itemIndex: Number,
    featImg: String,
    featTitle: String,
    featDescription: String,
    featItems: Array,
    featDirection: String
})
</script>

<style scoped>

/* Feature rows (desktop/tablet) */
.feature-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3.5rem;
  align-items: center;
}

.feature-row.reversed .feat-image {
  order: 2;
}
.feature-row.reversed .feat-content {
  order: 1;
}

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
  content: "•";
  color: #d87d4a;
  position: absolute;
  left: 0;
  font-size: 1.1rem;
  line-height: 1.3;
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

  .feature-row {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }

  .feat-card .feat-image {
    height: 100%;
  }

  .feat-content {
    justify-content: center;
    align-items: center;
  }
}
</style>
