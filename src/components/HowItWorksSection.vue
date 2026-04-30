<template>
  <section id="como-funciona" class="how-section">
    <div class="container">
      <div class="how-header">
        <h2 class="section-title">¿Cómo funciona?</h2>
        <div class="how-tabs">
          <button
            class="btn-primary tab-btn"
            :class="{ 'tab-active': activeTab === 'profesionales' }"
            @click="activeTab = 'profesionales'"
          >
            Profesionales
          </button>
          <button
            class="btn-outline tab-btn"
            :class="{ 'tab-active': activeTab === 'usuarios' }"
            @click="activeTab = 'usuarios'"
          >
            Usuarios
          </button>
        </div>
      </div>
      <div class="video-wrap">
        <iframe
          src="https://www.youtube.com/embed/dQw4w9WgXcQ"
          title="¿Cómo funciona Zapp?"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowfullscreen
        ></iframe>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
const activeTab = ref('profesionales')
</script>

<style scoped>
.how-section {
  padding: 5rem 0;
  background: #fff;
}

.how-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 2.5rem;
}

.how-tabs {
  display: flex;
  gap: 1rem;
}

.tab-btn {
  font-size: 0.88rem;
  padding: 10px 26px;
}

.video-wrap {
  position: relative;
  width: 100%;
  padding-bottom: 52%;
  border-radius: 20px;
  overflow: hidden;
  background: #111;
  box-shadow: 0 12px 50px rgba(55, 91, 139, 0.15);
}

.video-wrap iframe {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border: none;
}

/* ── Tablet ── */
@media (max-width: 1024px) {
  .how-header {
    gap: 1rem;
  }
}

/* ── Mobile ── */
@media (max-width: 768px) {
  .how-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 1.2rem;
    margin-bottom: 1.8rem;
  }
  .how-tabs {
    width: 100%;
  }
  .tab-btn {
    flex: 1;
    text-align: center;
    font-size: 0.85rem;
    padding: 9px 14px;
  }
  .video-wrap {
    border-radius: 14px;
    padding-bottom: 56%;
  }
}
</style>
