<template>
  <div class="app-container">
    <NavBar />
    <main>
      <div class="container-main">
        <HeroSection />
        <AboutSection />
        <ObjectivesSection />
        <HowItWorksSection />
        <FeaturesSection />
        <CTASection />
      </div>
    </main>
    <FooterSection />
  </div>
</template>

<script setup>
import NavBar from './components/NavBar.vue'
import HeroSection from './components/HeroSection.vue'
import AboutSection from './components/AboutSection.vue'
import ObjectivesSection from './components/ObjectivesSection.vue'
import HowItWorksSection from './components/HowItWorksSection.vue'
import FeaturesSection from './components/FeaturesSection.vue'
import CTASection from './components/CTASection.vue'
import FooterSection from './components/FooterSection.vue'
</script>
