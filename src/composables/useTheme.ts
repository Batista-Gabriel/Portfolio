
import { ref, watch, readonly } from 'vue'
import type { Theme } from '@/types'

const STORAGE_KEY = 'portfolio-theme'

// Estado vive fora da função → compartilhado entre todas as chamadas
const isDark = ref<boolean>(false)

function init(): void {
  const stored = localStorage.getItem(STORAGE_KEY) as Theme | null

  if (stored) {
    isDark.value = stored === 'dark'
  } else {
    // Respeita preferência do sistema operacional
    isDark.value = window.matchMedia('(prefers-color-scheme: dark)').matches
  }

  applyTheme()
}

function applyTheme(): void {
  document.documentElement.setAttribute(
    'data-theme',
    isDark.value ? 'dark' : 'light'
  )
}

function toggleTheme(): void {
  isDark.value = !isDark.value
}

watch(isDark, (val) => {
  applyTheme()
  localStorage.setItem(STORAGE_KEY, val ? 'dark' : 'light')
})

export function useTheme() {
  return {
    isDark: readonly(isDark),
    toggleTheme,
    init,
  }
}