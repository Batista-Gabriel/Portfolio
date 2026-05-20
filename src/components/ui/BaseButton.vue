<script setup lang="ts">
type ButtonVariant = 'accent' | 'outline' | 'ghost'
type ButtonSize = 'sm' | 'md' | 'lg'

interface Props {
  variant?: ButtonVariant
  size?: ButtonSize
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  uppercase?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'accent',
  size: 'md',
  type: 'button',
  disabled: false,
  uppercase: false,
})

defineEmits<{
  click: [event: MouseEvent]
}>()
</script>

<template>
  <button
    :type="props.type"
    :disabled="props.disabled"
    :class="[
      'base-btn',
      `base-btn--${props.variant}`,
      `base-btn--${props.size}`,
      { 'base-btn--uppercase': props.uppercase },
    ]"
    @click="$emit('click', $event)"
  >
    <slot />
  </button>
</template>

<style scoped>
.base-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-display);
  font-weight: 700;
  border: var(--border-width) solid var(--border);
  cursor: pointer;
  transition:
    transform var(--transition-fast),
    box-shadow var(--transition-fast),
    background-color var(--transition-base),
    color var(--transition-base);
  /* Neo-brutalismo: sem border-radius */
  border-radius: 0;
  line-height: 1;
  white-space: nowrap;
}

.base-btn--uppercase {
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

/* ----- TAMANHOS ----- */
.base-btn--sm  { padding: 6px 14px;  font-size: 0.8rem;  }
.base-btn--md  { padding: 12px 24px; font-size: 0.95rem; }
.base-btn--lg  { padding: 16px 32px; font-size: 1.05rem; }

/* ----- VARIANTES ----- */
.base-btn--accent {
  background-color: var(--color-accent);
  color: var(--accent-text);
  border-color: var(--border);
  /* Sombra brutalista */
  box-shadow: 3px 3px 0 var(--border);
}
.base-btn--accent:hover:not(:disabled) {
  transform: translate(-2px, -2px);
  box-shadow: 5px 5px 0 var(--border);
}
.base-btn--accent:active:not(:disabled) {
  transform: translate(1px, 1px);
  box-shadow: 1px 1px 0 var(--border);
}

.base-btn--outline {
  background-color: transparent;
  color: var(--text-primary);
  border-color: var(--border);
  box-shadow: 3px 3px 0 var(--border);
}
.base-btn--outline:hover:not(:disabled) {
  background-color: var(--color-accent);
  color: var(--accent-text);
  transform: translate(-2px, -2px);
  box-shadow: 5px 5px 0 var(--border);
}

.base-btn--ghost {
  background-color: transparent;
  color: var(--text-primary);
  border-color: transparent;
  box-shadow: none;
}
.base-btn--ghost:hover:not(:disabled) {
  color: var(--color-accent);
}

/* ----- DISABLED ----- */
.base-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
</style>