import { ref, computed, watch, readonly } from 'vue'
import type { PortfolioMode } from '@/types'
import { modeConfig } from '@/data/modeConfig'

const currentMode = ref<PortfolioMode>('todos')

function applyAccentColor(): void {
  const config = modeConfig[currentMode.value]
  const root = document.documentElement

  root.setAttribute('data-mode', currentMode.value)
  root.style.setProperty('--color-accent', config.accentColor)
  root.style.setProperty('--accent-text', config.accentTextColor)
}

function setMode(mode: PortfolioMode): void {
  currentMode.value = mode
}

watch(currentMode, () => {
  applyAccentColor()
}, { immediate: true })

export function usePortfolioMode() {
  const activeConfig = computed(() => modeConfig[currentMode.value])

  return {
    currentMode: readonly(currentMode),
    activeConfig,
    setMode,
  }
}