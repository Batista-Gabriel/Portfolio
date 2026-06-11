<script setup lang="ts">
import { ref, computed, watchEffect, onUnmounted } from 'vue'
import SimpleIcon from '@/components/ui/SimpleIcon.vue'
import { useProjects } from '@/composables/useProjects'
import { usePortfolioMode } from '@/composables/usePortfolioMode'
import { useI18n } from '@/i18n'
import { skills } from '@/data/skills'
import { iconMap } from '@/data/iconMap'
import { projects } from '@/data/projects'
import type { SkillCategory } from '@/types'

const { activeTech, clearTechFilter } = useProjects()
const { currentMode } = usePortfolioMode()
const { t } = useI18n()

const panelRef = ref<HTMLElement | null>(null)

const activeSkill = computed(() =>
    activeTech.value ? skills.find((s) => s.slug === activeTech.value) ?? null : null
)

const relatedProjects = computed(() => {
    if (!activeTech.value) return []
    return projects.filter((p) => {
        const matchesTech = p.techs.includes(activeTech.value!)
        if (currentMode.value === 'todos') return matchesTech
        return matchesTech && p.category === currentMode.value
    })
})

// Plural reativo ao idioma
// PT: "1 projeto" / "2 projetos"  — detectado pela presença de "(s)" na string
// EN/ES: "1 project(s)" — simplificado
const projectsLabel = computed(() => {
    const n = relatedProjects.value.length
    const raw = t.value.skillPanel.projects // ex: "projeto(s)" / "project(s)"
    // Remove "(s)" e adiciona "s" manualmente quando necessário
    const base = raw.replace('(s)', '')
    return `${n} ${base}${n !== 1 ? 's' : ''}`
})

watchEffect(() => {
    if (activeTech.value) requestAnimationFrame(() => panelRef.value?.focus())
})

function onKeydown(e: KeyboardEvent): void {
    if (e.key === 'Escape') clearTechFilter()
}
window.addEventListener('keydown', onKeydown)
onUnmounted(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
    <Transition name="panel">
        <aside v-if="activeSkill" ref="panelRef" class="skill-panel" role="dialog" aria-modal="false"
            :aria-labelledby="`skill-panel-title-${activeSkill.slug}`" tabindex="-1">
            <!-- Cabeçalho -->
            <div class="skill-panel__header">
                <div class="skill-panel__icon-wrap">
                    <SimpleIcon :slug="iconMap[activeSkill.slug] || activeSkill.slug" :size="32"
                        :title="activeSkill.label" />
                </div>

                <div class="skill-panel__title-group">
                    <h3 :id="`skill-panel-title-${activeSkill.slug}`" class="skill-panel__title">
                        {{ activeSkill.label }}
                    </h3>
                    <!-- Categoria traduzida -->
                    <span class="skill-panel__category">
                        {{ t.skills.categories[activeSkill.category as SkillCategory] }}
                    </span>
                </div>

                <button class="skill-panel__close" :aria-label="t.skillPanel.closeLabel" @click="clearTechFilter">
                    ✕
                </button>
            </div>

            <!-- Estatísticas -->
            <div class="skill-panel__stats">
                <div v-if="activeSkill.yearsOfExp" class="skill-panel__stat">
                    <span class="skill-panel__stat-value">{{ activeSkill.yearsOfExp }}</span>
                    <span class="skill-panel__stat-label">{{ t.skillPanel.yearsExp }}</span>
                </div>
                <div class="skill-panel__stat">
                    <span class="skill-panel__stat-value">{{ relatedProjects.length }}</span>
                    <span class="skill-panel__stat-label">{{ projectsLabel.split(' ').slice(1).join(' ') }}</span>
                </div>
            </div>

            <!-- Projetos relacionados -->
            <div class="skill-panel__projects">
                <p class="skill-panel__projects-label">{{ t.skillPanel.relatedTitle }}</p>

                <ul v-if="relatedProjects.length > 0" class="skill-panel__project-list" role="list">
                    <li v-for="project in relatedProjects" :key="project.id">
                        <a v-if="project.link" :href="project.link" target="_blank" rel="noopener noreferrer"
                            class="skill-panel__project-link">
                            <span class="skill-panel__project-title">{{ project.title }}</span>
                            <span class="skill-panel__project-arrow">→</span>
                        </a>
                        <div v-else class="skill-panel__project-link skill-panel__project-link--disabled">
                            <span class="skill-panel__project-title">{{ project.title }}</span>
                            <span class="skill-panel__project-arrow" style="opacity:0.4">—</span>
                        </div>
                    </li>
                </ul>

                <p v-else class="skill-panel__projects-empty">{{ t.skillPanel.empty }}</p>
            </div>

            <!-- Limpar filtro -->
            <button class="skill-panel__clear" @click="clearTechFilter">
                {{ t.skillPanel.clearFilter }}
            </button>
        </aside>
    </Transition>
</template>

<style scoped>
.skill-panel {
    position: fixed;
    bottom: 1.5rem;
    right: 1.5rem;
    width: min(340px, calc(100vw - 3rem));
    background-color: var(--bg-primary);
    border: var(--border-width) solid var(--border);
    box-shadow: 6px 6px 0 var(--border);
    z-index: 200;
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
    padding: 1.25rem;
    outline: none;
}

.skill-panel:focus-visible {
    outline: 3px solid var(--color-accent);
    outline-offset: 2px;
}

.skill-panel__header {
    display: flex;
    align-items: center;
    gap: 0.75rem;
}

.skill-panel__icon-wrap {
    width: 48px;
    height: 48px;
    border: var(--border-width) solid var(--border);
    background-color: var(--bg-surface);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    color: var(--text-primary);
}

.skill-panel__title-group {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 2px;
}

.skill-panel__title {
    font-size: 1.1rem;
    font-weight: 900;
    line-height: 1.2;
}

.skill-panel__category {
    font-size: 0.7rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--color-accent);
    transition: color var(--transition-base);
}

.skill-panel__close {
    font-size: 1rem;
    font-weight: 700;
    color: var(--text-secondary);
    background: none;
    border: var(--border-width) solid transparent;
    padding: 4px 8px;
    cursor: pointer;
    transition: color var(--transition-fast), border-color var(--transition-fast);
    align-self: flex-start;
}

.skill-panel__close:hover {
    color: var(--text-primary);
    border-color: var(--border);
}

.skill-panel__stats {
    display: flex;
    gap: 1.5rem;
    padding: 0.75rem;
    border: var(--border-width) solid var(--border);
    background-color: var(--bg-surface);
}

.skill-panel__stat {
    display: flex;
    flex-direction: column;
    gap: 2px;
}

.skill-panel__stat-value {
    font-size: 1.8rem;
    font-weight: 900;
    font-family: var(--font-mono);
    color: var(--color-accent);
    line-height: 1;
    transition: color var(--transition-base);
}

.skill-panel__stat-label {
    font-size: 0.7rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--text-secondary);
}

.skill-panel__projects {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.skill-panel__projects-label {
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--text-secondary);
}

.skill-panel__project-list {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
}

.skill-panel__project-link {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 8px 10px;
    border: var(--border-width) solid var(--border);
    background-color: var(--bg-surface);
    text-decoration: none;
    transition: background-color var(--transition-fast), border-color var(--transition-fast);
}

.skill-panel__project-link:not(.skill-panel__project-link--disabled):hover {
    background-color: var(--color-accent);
    border-color: var(--color-accent);
    color: var(--accent-text);
}

.skill-panel__project-link:not(.skill-panel__project-link--disabled):hover .skill-panel__project-arrow {
    transform: translateX(4px);
}

.skill-panel__project-link--disabled {
    opacity: 0.5;
    cursor: default;
}

.skill-panel__project-title {
    font-size: 0.85rem;
    font-weight: 700;
}

.skill-panel__project-arrow {
    font-size: 0.85rem;
    transition: transform var(--transition-fast);
}

.skill-panel__projects-empty {
    font-size: 0.82rem;
    color: var(--text-secondary);
    font-style: italic;
}

.skill-panel__clear {
    font-family: var(--font-display);
    font-size: 0.8rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    padding: 8px 14px;
    border: var(--border-width) solid var(--color-accent);
    color: var(--color-accent);
    background: none;
    cursor: pointer;
    width: 100%;
    transition: background-color var(--transition-fast), color var(--transition-fast);
}

.skill-panel__clear:hover {
    background-color: var(--color-accent);
    color: var(--accent-text);
}

.panel-enter-active {
    transition: opacity 0.25s ease, transform 0.25s cubic-bezier(0.34, 1.4, 0.64, 1);
}

.panel-leave-active {
    transition: opacity 0.2s ease, transform 0.2s ease;
}

.panel-enter-from {
    opacity: 0;
    transform: translateY(20px) scale(0.97);
}

.panel-leave-to {
    opacity: 0;
    transform: translateY(10px) scale(0.97);
}

@media (max-width: 480px) {
    .skill-panel {
        bottom: 0;
        right: 0;
        width: 100%;
        box-shadow: 0 -4px 0 var(--border);
        border-bottom: none;
    }
}
</style>