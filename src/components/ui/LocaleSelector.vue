<script setup lang="ts">
import { useI18n } from '@/i18n'
import type { Locale } from '@/i18n/types'

const { currentLocale, setLocale } = useI18n()

const options: { value: Locale; label: string; lang: string }[] = [
    { value: 'pt', label: 'PT', lang: 'pt-BR' },
    { value: 'en', label: 'EN', lang: 'en' },
    { value: 'es', label: 'ES', lang: 'es' },
]
</script>

<template>
    <div class="locale-selector" role="group" aria-label="Selecionar idioma">
        <button v-for="option in options" :key="option.value" class="locale-selector__btn"
            :class="{ 'locale-selector__btn--active': currentLocale === option.value }" :lang="option.lang"
            :aria-pressed="currentLocale === option.value" :aria-label="`Idioma: ${option.label}`"
            @click="setLocale(option.value)">
            {{ option.label }}
        </button>
    </div>
</template>

<style scoped>
.locale-selector {
    display: inline-flex;
    border: var(--border-width) solid var(--border);
    overflow: hidden;
}

.locale-selector__btn {
    padding: 5px 9px;
    font-family: var(--font-mono);
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 0.06em;
    background-color: transparent;
    color: var(--text-secondary);
    border: none;
    border-right: var(--border-width) solid var(--border);
    cursor: pointer;
    transition: background-color var(--transition-fast), color var(--transition-fast);
    line-height: 1;
}

.locale-selector__btn:last-child {
    border-right: none;
}

.locale-selector__btn--active {
    background-color: var(--color-accent);
    color: var(--accent-text);
}

.locale-selector__btn:not(.locale-selector__btn--active):hover {
    background-color: var(--bg-surface);
    color: var(--text-primary);
}
</style>