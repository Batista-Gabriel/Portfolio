<script setup lang="ts">
import { computed } from 'vue'
import SkillSticker from '@/components/ui/SkillSticker.vue'
import { usePortfolioMode } from '@/composables/usePortfolioMode'
import { useProjects } from '@/composables/useProjects'
import { useScrollReveal } from '@/composables/useScrollReveal'
import { useI18n } from '@/i18n'
import { skills } from '@/data/skills'
import type { Skill } from '@/types'

const { currentMode, activeConfig } = usePortfolioMode()
const { activeTech, setActiveTech } = useProjects()
const { observe } = useScrollReveal()
const { t } = useI18n()

const visibleCategories = computed(() => {
  if (currentMode.value === 'todos') return ['geral', 'web', 'sistemas']
  if (currentMode.value === 'web') return ['geral', 'web']
  if (currentMode.value === 'sistemas') return ['geral', 'sistemas']
  return ['geral']
})

const skillsByCategory = computed(() => {
  return (category: string): Skill[] => skills.filter((s) => s.category === category)
})

// Labels de categoria reativos ao idioma
const categoryLabel = computed(() => (cat: string) =>
  t.value.skills.categories[cat as keyof typeof t.value.skills.categories] ?? cat
)
</script>

<template>
  <section id="skills" class="skills" aria-label="Habilidades">
    <div :ref="(el) => observe(el as Element)" class="skills__inner reveal">

      <h2 class="skills__title">{{ activeConfig.skillsTitle }}</h2>

      <div class="skills__categories">
        <div v-for="category in visibleCategories" :key="category" class="skills__category">
          <h3 class="skills__category-title">
            <span class="skills__category-tag">{{ categoryLabel(category) }}</span>
          </h3>
          <div class="skills__stickers" role="list" :aria-label="categoryLabel(category)">
            <SkillSticker v-for="skill in skillsByCategory(category)" :key="skill.slug" :skill="skill"
              :is-active="activeTech === skill.slug" role="listitem" @select="setActiveTech" />
          </div>
        </div>
      </div>

      <Transition name="fade">
        <div v-if="activeTech" class="skills__filter-active" role="status" aria-live="polite">
          <span>{{ t.skills.filterLabel }} <strong>{{ activeTech }}</strong></span>
          <button class="skills__filter-clear" @click="setActiveTech(activeTech!)">
            {{ t.skills.clearFilter }}
          </button>
        </div>
      </Transition>

    </div>
  </section>
</template>

<style scoped>
.skills {
  padding: 4rem 1.5rem;
}

.skills__inner {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
}

.skills__title {
  font-size: clamp(1.5rem, 3vw, 2rem);
  font-weight: 900;
  text-align: center;
  text-decoration: underline;
  text-underline-offset: 6px;
  text-decoration-color: var(--color-accent);
  text-decoration-thickness: 3px;
  transition: text-decoration-color var(--transition-base);
}

.skills__categories {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.skills__category-title {
  margin-bottom: 0.75rem;
}

.skills__category-tag {
  display: inline-block;
  background-color: var(--bg-surface);
  border: var(--border-width) solid var(--border);
  padding: 3px 10px;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-secondary);
}

.skills__stickers {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.skills__filter-active {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 10px 16px;
  border: var(--border-width) solid var(--color-accent);
  background-color: color-mix(in srgb, var(--color-accent) 10%, transparent);
  font-size: 0.85rem;
  font-weight: 500;
}

.skills__filter-clear {
  font-family: var(--font-display);
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--color-accent);
  background: none;
  border: var(--border-width) solid var(--color-accent);
  padding: 2px 10px;
  cursor: pointer;
  transition: background-color var(--transition-fast), color var(--transition-fast);
}

.skills__filter-clear:hover {
  background-color: var(--color-accent);
  color: var(--accent-text);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>