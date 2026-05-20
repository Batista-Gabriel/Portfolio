<script setup lang="ts">
import { computed } from 'vue'
import * as simpleIcons from 'simple-icons'

interface Props {
    slug: string         // ex: 'vuedotjs', 'typescript', 'docker'
    size?: number        // px
    title?: string       // acessibilidade
}

const props = withDefaults(defineProps<Props>(), {
    size: 24,
    title: '',
})

// simple-icons exporta como "si" + PascalCase do slug
// ex: slug "vuedotjs" → "siVuedotjs"
const icon = computed(() => {
    const key = `si${props.slug.charAt(0).toUpperCase()}${props.slug.slice(1)}` as keyof typeof simpleIcons
    return simpleIcons[key] as { svg: string; title: string; hex: string } | undefined
})

// SVG com currentColor para respeitar o tema
const svgContent = computed(() => {
    if (!icon.value) return null
    // Substitui fill hardcoded pelo currentColor
    return icon.value.svg.replace(
        '<svg',
        '<svg fill="currentColor"')
})
</script>

<template>
    <span v-if="svgContent" class="simple-icon" :style="{ width: `${size}px`, height: `${size}px` }"
        :aria-label="title || icon?.title" :role="title ? 'img' : undefined" :aria-hidden="!title ? 'true' : undefined"
        v-html="svgContent" />
    <!-- Fallback textual quando ícone não existe -->
    <span v-else class="simple-icon simple-icon--fallback" :style="{ width: `${size}px`, height: `${size}px` }"
        :aria-label="title || slug" :title="slug">
        {{ slug.slice(0, 2).toUpperCase() }}
    </span>
</template>

<style scoped>
.simple-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
}

/* Garante que o SVG interno preencha o container */
.simple-icon :deep(svg) {
    width: 100%;
    height: 100%;
}

.simple-icon--fallback {
    font-size: 0.6em;
    font-weight: 700;
    font-family: var(--font-mono);
    background-color: var(--bg-surface);
    border: 1px solid var(--border);
}
</style>