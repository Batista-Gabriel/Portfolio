
import { ref, computed, watch, readonly } from 'vue'
import { projects } from '@/data/projects'
import { usePortfolioMode } from './usePortfolioMode'
import type { Project } from '@/types'

// Estado de filtro por tech (null = sem filtro ativo)
const activeTech = ref<string | null>(null)

export function useProjects() {
  const { currentMode } = usePortfolioMode()

  // Projetos filtrados por modo
  const projectsByMode = computed<Project[]>(() => {
    if (currentMode.value === 'todos') return projects
    return projects.filter((p) => p.category === currentMode.value)
  })

  // Projetos filtrados por modo + tech ativa
  const filteredProjects = computed<Project[]>(() => {
    if (!activeTech.value) return projectsByMode.value
    return projectsByMode.value.filter((p) =>
      p.techs.includes(activeTech.value!)
    )
  })

  function setActiveTech(slug: string): void {
    // Toggle: clicar na mesma tech limpa o filtro
    activeTech.value = activeTech.value === slug ? null : slug
  }

  function clearTechFilter(): void {
    activeTech.value = null
  }

  // Ao mudar de modo, reseta o filtro de tech automaticamente
  // (evita estado inconsistente: modo "web" com tech "python" ativa)
  watch(currentMode, () => {
    clearTechFilter()
  })

  return {
    filteredProjects,
    activeTech: readonly(activeTech),
    setActiveTech,
    clearTechFilter,
  }
}