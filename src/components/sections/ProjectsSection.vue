<script setup lang="ts">
import ProjectCard from './ProjectCard.vue'
import { usePortfolioMode } from '@/composables/usePortfolioMode'
import { useProjects } from '@/composables/useProjects'
import { useScrollReveal } from '@/composables/useScrollReveal'

const { activeConfig } = usePortfolioMode()
const { filteredProjects } = useProjects()
const { observe } = useScrollReveal()

// Stagger: cada card recebe um delay baseado no índice
// Usamos o hook @enter do TransitionGroup para injetar o delay
// via style — sem CSS global ou classes dinâmicas por index
function onEnter(el: Element, done: () => void): void {
  const index = Number((el as HTMLElement).dataset.index ?? 0)
  ;(el as HTMLElement).style.transitionDelay = `${index * 60}ms`
  // Remove o delay após a animação para não afetar hover/interações
  el.addEventListener('transitionend', () => {
    ;(el as HTMLElement).style.transitionDelay = '0ms'
    done()
  }, { once: true })
}
</script>

<template>
  <section id="projects" class="projects" aria-label="Projetos">
    <div class="projects__inner">

      <div
        :ref="(el) => observe(el as Element)"
        class="projects__header reveal"
      >
        <h2 class="projects__title">Projetos</h2>
        <p class="projects__tagline">{{ activeConfig.sectionTagline }}</p>
      </div>

      <!-- Grid de projetos com stagger -->
      <TransitionGroup
        name="project-list"
        tag="div"
        class="projects__grid"
        @enter="onEnter"
      >
        <ProjectCard
          v-for="(project, index) in filteredProjects"
          :key="project.id"
          :project="project"
          :data-index="index"
        />
      </TransitionGroup>

      <!-- Estado vazio -->
      <Transition name="fade">
        <div v-if="filteredProjects.length === 0" class="projects__empty" role="status">
          <span>Nenhum projeto encontrado com esse filtro.</span>
        </div>
      </Transition>

    </div>
  </section>
</template>

<style scoped>
.projects {
  padding: 4rem 1.5rem;
  border-top: var(--border-width) solid var(--border);
}

.projects__inner {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
}

.projects__header {
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.projects__title {
  font-size: clamp(1.8rem, 4vw, 2.5rem);
  font-weight: 900;
  text-decoration: underline;
  text-decoration-color: var(--color-accent);
  text-underline-offset: 6px;
  text-decoration-thickness: 3px;
}

.projects__tagline {
  font-size: 0.95rem;
  color: var(--text-secondary);
}

/* Grid responsivo */
.projects__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

@media (max-width: 1023px) {
  .projects__grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 600px) {
  .projects__grid { grid-template-columns: 1fr; }
}

/* Estado vazio */
.projects__empty {
  text-align: center;
  padding: 3rem;
  border: var(--border-width) dashed var(--border);
  color: var(--text-secondary);
  font-size: 0.95rem;
}

/* Animações do TransitionGroup */
.project-list-enter-active,
.project-list-leave-active { transition: all 0.3s ease; }
.project-list-enter-from   { opacity: 0; transform: translateY(16px); }
.project-list-leave-to     { opacity: 0; transform: translateY(-8px); }

.fade-enter-active, .fade-leave-active { transition: opacity 0.2s ease; }
.fade-enter-from, .fade-leave-to       { opacity: 0; }
</style>