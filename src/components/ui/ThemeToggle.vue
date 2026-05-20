<script setup lang="ts">

import { computed } from 'vue'
import { useTheme } from '@/composables/useTheme'

const { isDark, toggleTheme } = useTheme()

const ariaLabel = computed(() =>
  isDark.value ? 'Ativar tema claro' : 'Ativar tema escuro'
)
</script>

<template>
  <button
    class="theme-toggle"
    role="switch"
    :aria-checked="isDark"
    :aria-label="ariaLabel"
    @click="toggleTheme"
  >
    <span class="theme-toggle__icon" :class="{ 'theme-toggle__icon--rotated': isDark }">
      <!-- Sol (light mode) -->
      <svg
        v-if="!isDark"
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2.5"
        stroke-linecap="square"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="4" />
        <line x1="12" y1="2"  x2="12" y2="5"  />
        <line x1="12" y1="19" x2="12" y2="22" />
        <line x1="4.22" y1="4.22"  x2="6.34" y2="6.34"  />
        <line x1="17.66" y1="17.66" x2="19.78" y2="19.78" />
        <line x1="2"  y1="12" x2="5"  y2="12" />
        <line x1="19" y1="12" x2="22" y2="12" />
        <line x1="4.22"  y1="19.78" x2="6.34"  y2="17.66" />
        <line x1="17.66" y1="6.34"  x2="19.78" y2="4.22"  />
      </svg>

      <!-- Lua (dark mode) -->
      <svg
        v-else
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2.5"
        stroke-linecap="square"
        aria-hidden="true"
      >
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
    </span>
  </button>
</template>

<style scoped>
.theme-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background-color: transparent;
  border: var(--border-width) solid var(--border);
  color: var(--text-primary);
  cursor: pointer;
  transition:
    background-color var(--transition-fast),
    color var(--transition-fast),
    box-shadow var(--transition-fast),
    transform var(--transition-fast);
  /* Brutalismo: sem border-radius */
  border-radius: 0;
  box-shadow: 2px 2px 0 var(--border);
}

.theme-toggle:hover {
  background-color: var(--color-accent);
  color: var(--accent-text);
  transform: translate(-1px, -1px);
  box-shadow: 3px 3px 0 var(--border);
}

.theme-toggle:active {
  transform: translate(1px, 1px);
  box-shadow: 0px 0px 0 var(--border);
}

/* Animação de rotação no ícone ao trocar tema */
.theme-toggle__icon {
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.theme-toggle__icon--rotated {
  transform: rotate(180deg);
}
</style>