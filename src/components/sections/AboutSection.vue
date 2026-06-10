<script setup lang="ts">
import { useScrollReveal } from '@/composables/useScrollReveal'
import { useI18n } from '@/i18n'

const { observe } = useScrollReveal()
const { t } = useI18n()
</script>

<template>
    <section id="about" class="about" :aria-label="t.about.ariaLabel">
        <div :ref="(el) => observe(el as Element)" class="about__inner reveal">

            <div class="about__header">
                <h2 class="about__title">{{ t.about.title }}</h2>
                <div class="about__title-line" aria-hidden="true" />
            </div>

            <div class="about__body">
                <p class="about__bio">{{ t.about.bio }}</p>

                <div class="about__skills" aria-label="Soft skills">
                    <span v-for="skill in t.about.softSkills" :key="skill" class="about__skill-badge">
                        {{ skill }}
                    </span>
                </div>
            </div>

            <div class="about__sticker" aria-hidden="true">&lt;/code&gt;</div>
        </div>
    </section>
</template>

<style scoped>
.about {
    padding: 4rem 1.5rem;
    border-top: var(--border-width) solid var(--border);
    border-bottom: var(--border-width) solid var(--border);
}

.about__inner {
    max-width: 800px;
    margin: 0 auto;
    position: relative;
}

.about__header {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-bottom: 2rem;
}

.about__title {
    font-size: clamp(1.5rem, 3vw, 2rem);
    font-weight: 900;
    white-space: nowrap;
}

.about__title-line {
    flex: 1;
    height: var(--border-width);
    background-color: var(--border);
}

.about__body {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
}

.about__bio {
    font-size: 1rem;
    line-height: 1.75;
    color: var(--text-secondary);
}

.about__skills {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
}

.about__skill-badge {
    padding: 5px 14px;
    border: var(--border-width) solid var(--border);
    font-size: 0.8rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--text-primary);
    background-color: var(--bg-surface);
    transition: background-color var(--transition-fast), color var(--transition-fast);
}

.about__skill-badge:hover {
    background-color: var(--color-accent);
    color: var(--accent-text);
}

.about__sticker {
    position: absolute;
    top: 0;
    right: -1rem;
    padding: 6px 10px;
    background-color: var(--color-accent);
    color: var(--accent-text);
    border: var(--border-width) solid var(--border);
    font-family: var(--font-mono);
    font-size: 0.75rem;
    font-weight: 700;
    transform: rotate(3deg);
    box-shadow: 3px 3px 0 var(--border);
    pointer-events: none;
    transition: background-color var(--transition-base), color var(--transition-base);
}

@media (max-width: 767px) {
    .about__sticker {
        display: none;
    }
}
</style>