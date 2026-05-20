<script setup lang="ts">
import TheNavbar from '@/components/layout/TheNavbar.vue'
import TheFooter from '@/components/layout/TheFooter.vue'
import HeroSection from '@/components/sections/HeroSection.vue'
import AboutSection from '@/components/sections/AboutSection.vue'
import SkillsSection from '@/components/sections/SkillsSection.vue'
import ProjectsSection from '@/components/sections/ProjectsSection.vue'
import ContactSection from '@/components/sections/ContactSection.vue'
import SkillDetailPanel from '@/components/ui/SkillDetailPanel.vue'
</script>

<template>
  <div class="app">
    <TheNavbar />
    <main id="main-content">
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ContactSection />
    </main>
    <TheFooter />

    <!--
      SkillDetailPanel fora do <main> para não ser afetado por
      qualquer overflow ou z-index de seções internas.
      Posicionamento é fixed — independe do fluxo do documento.
    -->
    <SkillDetailPanel />
  </div>
</template>

<style>
.app {
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
}

#main-content { flex: 1; }

/* Skip link de acessibilidade */
.skip-link {
  position: absolute;
  top: -100%;
  left: 1rem;
  padding: 8px 16px;
  background-color: var(--color-accent);
  color: var(--accent-text);
  font-weight: 700;
  z-index: 9999;
  transition: top 0.2s;
}
.skip-link:focus { top: 1rem; }
</style>