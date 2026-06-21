<template>
  <div class="app">
    <NavBar />
    <main>
      <HeroSection />
      <CategoriesSection />
      <HowItWorksSection />
      <GuaranteesSection />
      <TestimonialSection />
      <CTASection />
    </main>
    <FooterSection />
  </div>
</template>

<script setup>
import NavBar from './components/NavBar.vue'
import HeroSection from './components/HeroSection.vue'
import CategoriesSection from './components/CategoriesSection.vue'
import HowItWorksSection from './components/HowItWorksSection.vue'
import GuaranteesSection from './components/GuaranteesSection.vue'
import TestimonialSection from './components/TestimonialSection.vue'
import CTASection from './components/CTASection.vue'
import FooterSection from './components/FooterSection.vue'
</script>
