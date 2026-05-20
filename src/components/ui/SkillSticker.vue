<script setup lang="ts">

import SimpleIcon from '@/components/ui/SimpleIcon.vue'
import { iconMap } from '@/data/iconMap'
import type { Skill } from '@/types'

interface Props {
  skill: Skill
  isActive?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  isActive: false,
})

const emit = defineEmits<{
  select: [slug: string]
}>()

function handleClick(): void {
  if (props.skill.interactive) {
    emit('select', props.skill.slug)
  }
}
</script>

<template>
  <div class="skill-sticker" :class="[
    `skill-sticker--${skill.category}`,
    {
      'skill-sticker--interactive': skill.interactive,
      'skill-sticker--active': isActive,
      'skill-sticker--decorative': !skill.interactive,
    },
  ]" :role="skill.interactive ? 'button' : undefined" :tabindex="skill.interactive ? 0 : undefined"
    :aria-pressed="skill.interactive ? isActive : undefined"
    :aria-label="skill.interactive ? `Filtrar por ${skill.label}` : undefined" @click="handleClick"
    @keydown.enter="handleClick" @keydown.space.prevent="handleClick">
    <!-- Ícone via simple-icons -->
    <SimpleIcon :slug="iconMap[skill.slug] || skill.slug" :size="18" :title="skill.label" />

    <span class="skill-sticker__label">{{ skill.label }}</span>

    <!-- Badge de anos de experiência (só interativos com yearsOfExp) -->
    <span v-if="skill.interactive && skill.yearsOfExp" class="skill-sticker__badge">
      {{ skill.yearsOfExp }}a
    </span>
  </div>
</template>

<style scoped>
.skill-sticker {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border: var(--border-width) solid var(--border);
  background-color: var(--bg-surface);
  font-family: var(--font-display);
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--text-primary);
  transition:
    background-color var(--transition-fast),
    color var(--transition-fast),
    transform var(--transition-fast),
    box-shadow var(--transition-fast);
  user-select: none;
  /* Sombra brutalista padrão */
  box-shadow: 2px 2px 0 var(--border);
}

/* ----- DECORATIVO (não clicável) ----- */
.skill-sticker--decorative {
  opacity: 0.7;
  cursor: default;
}

.skill-sticker--decorative:hover {
  animation: wobble 0.4s ease-in-out;
}

/* ----- INTERATIVO (clicável) ----- */
.skill-sticker--interactive {
  cursor: pointer;
}

.skill-sticker--interactive:hover {
  background-color: var(--color-accent);
  color: var(--accent-text);
  transform: translateY(-2px);
  box-shadow: 2px 4px 0 var(--border), 0 0 8px color-mix(in srgb, var(--color-accent) 40%, transparent);
}

.skill-sticker--interactive:active {
  transform: translateY(0);
  box-shadow: 2px 2px 0 var(--border);
}

/* ----- ATIVO (filtro aplicado) ----- */
.skill-sticker--active {
  background-color: var(--color-accent);
  color: var(--accent-text);
  /* Borda dupla: truque de outline para simular borda extra */
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
  box-shadow: 2px 2px 0 var(--border), 0 0 12px color-mix(in srgb, var(--color-accent) 50%, transparent);
}

/* ----- BADGE de experiência ----- */
.skill-sticker__badge {
  font-size: 0.65rem;
  font-family: var(--font-mono);
  padding: 1px 4px;
  background-color: var(--border);
  color: var(--bg-primary);
  line-height: 1.4;
}

.skill-sticker--active .skill-sticker__badge,
.skill-sticker--interactive:hover .skill-sticker__badge {
  background-color: var(--accent-text);
  color: var(--color-accent);
}

/* ----- ANIMAÇÕES ----- */
@keyframes wobble {

  0%,
  100% {
    transform: rotate(0deg);
  }

  25% {
    transform: rotate(-3deg);
  }

  75% {
    transform: rotate(3deg);
  }
}
</style>