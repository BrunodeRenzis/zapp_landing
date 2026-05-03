<template>
  <section id="como-funciona" class="how-section">
    <h2 class="section-title">¿Cómo funciona?</h2>
    <div class="container">
      <div class="how-tabs">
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
        <div class="video-wrap">
          <iframe
            :src="videos[activeTab]"
            title="¿Cómo funciona Zapp?"
            frameborder="0"
            allow="
              accelerometer;
              autoplay;
              clipboard-write;
              encrypted-media;
              gyroscope;
              picture-in-picture;
            "
            allowfullscreen
          ></iframe>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from "vue";

const activeTab = ref("usuarios");

const videos = {
  usuarios: "https://www.youtube.com/embed/NATSpYWERIE?si=c5LZevufDT41-v3z",
  profesionales:
    "https://www.youtube.com/embed/3ng1Vbuh1Fg?si=XW_waivqXScN34Qo",
};
</script>

<style scoped>
.how-section {
  padding: 5rem 0;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  gap: 2.188rem;
}

.how-section .container {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  gap: 2.188rem;
}

.how-tabs {
  width: 100%;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  flex-direction: column;
  gap: 1rem;
}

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

  .video-wrap {
    border-radius: 14px;
    padding-bottom: 56%;
  }

  .btns {
    justify-content: center;
  }

  .tab-btn-left,
  .tab-btn-right {
    padding: 5px 20px;
  }

  .video-wrap {
    height: 370px;
  }

  .video-wrap iframe {
    height: 100%;
  }
}
</style>
