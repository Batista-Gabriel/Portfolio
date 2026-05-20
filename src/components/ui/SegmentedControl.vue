<script setup lang="ts">

import type { PortfolioMode } from '@/types'

interface Option {
  value: PortfolioMode
  label: string
}

interface Props {
  options: Option[]
  modelValue: PortfolioMode
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'update:modelValue': [value: PortfolioMode]
}>()

function select(value: PortfolioMode): void {
  if (value !== props.modelValue) {
    emit('update:modelValue', value)
  }
}
</script>

<template>
  <div
    class="segmented-control"
    role="group"
    aria-label="Modo de portfólio"
  >
    <button
      v-for="option in props.options"
      :key="option.value"
      class="segmented-control__item"
      :class="{ 'segmented-control__item--active': option.value === props.modelValue }"
      :aria-pressed="option.value === props.modelValue"
      @click="select(option.value)"
    >
      {{ option.label }}
    </button>
  </div>
</template>

<style scoped>
.segmented-control {
  display: inline-flex;
  border: var(--border-width) solid var(--border);
  /* Container sem gap — bordas internas entre itens são simuladas */
  overflow: hidden;
}

.segmented-control__item {
  padding: 8px 18px;
  font-family: var(--font-display);
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  background-color: transparent;
  color: var(--text-secondary);
  border: none;
  /* Borda direita separa os itens (exceto o último) */
  border-right: var(--border-width) solid var(--border);
  cursor: pointer;
  transition:
    background-color var(--transition-base),
    color var(--transition-base);
  white-space: nowrap;
}

.segmented-control__item:last-child {
  border-right: none;
}

/* Estado ativo: usa a accent color atual */
.segmented-control__item--active {
  background-color: var(--color-accent);
  color: var(--accent-text);
}

.segmented-control__item:not(.segmented-control__item--active):hover {
  background-color: var(--bg-surface);
  color: var(--text-primary);
}
</style>