<script setup lang="ts">
import BaseButton from '@/components/ui/BaseButton.vue'
import SimpleIcon from '@/components/ui/SimpleIcon.vue'
import { usePortfolioMode } from '@/composables/usePortfolioMode'
import { useScrollReveal } from '@/composables/useScrollReveal'
import { useI18n } from '@/i18n'

const { activeConfig } = usePortfolioMode()
const { observe } = useScrollReveal()
const { t } = useI18n()

const stickers = [
    { label: 'VS Code', iconSlug: 'visualstudiocode', rotate: '-6deg', top: '5%', left: '-10%', delay: '0s' },
    { label: 'Node.js', iconSlug: 'nodedotjs', rotate: '8deg', top: '60%', left: '-8%', delay: '0.8s' },
    { label: 'Figma', iconSlug: 'figma', rotate: '-4deg', top: '5%', right: '-8%', delay: '1.4s' },
    { label: 'Notion', iconSlug: 'notion', rotate: '6deg', bottom: '8%', right: '-6%', delay: '0.4s' },
]

function scrollToContact(): void {
    const target = document.getElementById('contact')
    if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
    } else {
        window.location.hash = '#contact'
    }
}
</script>

<template>
    <section id="hero" class="hero" aria-label="Apresentação">
        <div class="hero__inner">

            <div :ref="(el) => observe(el as Element)" class="hero__content reveal" style="--reveal-delay: 0.1s">
                <span class="hero__tag">Gabriel Batista de Almeida</span>
                <h1 class="hero__title">{{ activeConfig.heroTitle }}</h1>
                <p class="hero__subtitle">{{ activeConfig.heroSubtitle }}</p>
                <BaseButton variant="accent" size="lg" uppercase @click="scrollToContact">
                    {{ t.hero.ctaButton }}
                </BaseButton>
            </div>

            <div :ref="(el) => observe(el as Element)" class="hero__visual reveal" style="--reveal-delay: 0.25s">
                <div v-for="sticker in stickers" :key="sticker.label" class="hero__sticker" :style="{
                    '--sticker-rotate': sticker.rotate, '--float-delay': sticker.delay,
                    top: sticker.top, left: sticker.left, right: sticker.right, bottom: sticker.bottom
                }" aria-hidden="true">
                    <SimpleIcon :slug="sticker.iconSlug" :size="16" />
                    {{ sticker.label }}
                </div>

                <div class="hero__photo-frame">

                    <div class="hero__photo-placeholder" :aria-label="t.hero.photoAlt">
                        <img src="../../assets/images/Imagem de perfil.png" alt="">
                    </div>
                </div>
            </div>

        </div>
    </section>
</template>

<style scoped>
.hero {
    padding: 5rem 1.5rem 4rem;
}

.hero__inner {
    max-width: 1200px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
    align-items: center;
}

.hero__content {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
}

.hero__tag {
    display: inline-block;
    background-color: var(--color-accent);
    color: var(--accent-text);
    border: var(--border-width) solid var(--border);
    padding: 4px 12px;
    font-size: 0.8rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    width: fit-content;
    transition: background-color var(--transition-base), color var(--transition-base);
}

.hero__title {
    font-size: clamp(2rem, 4.5vw, 3.5rem);
    font-weight: 900;
    line-height: 1.1;
    letter-spacing: -0.03em;
    color: var(--text-primary);
}

.hero__subtitle {
    font-size: 1rem;
    line-height: 1.6;
    color: var(--text-secondary);
    max-width: 480px;
}

.hero__visual {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 2rem;
}

.hero__photo-frame {
    border: 3px solid var(--border);
    box-shadow: 6px 6px 0 var(--border);
    width: 300px;
    height: 360px;
    overflow: hidden;
    transition: box-shadow var(--transition-fast), transform var(--transition-fast);
}

.hero__photo-frame:hover {
    transform: translate(-2px, -2px);
    box-shadow: 8px 8px 0 var(--border);
}

.hero__photo-placeholder {
    width: 100%;
    height: 100%;
    background-color: var(--bg-surface);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.2rem;
    font-weight: 900;
    letter-spacing: 0.1em;
    color: var(--text-secondary);
}

.hero__sticker {
    position: absolute;
    padding: 6px 10px;
    background-color: var(--bg-surface);
    border: var(--border-width) solid var(--border);
    box-shadow: 3px 3px 0 var(--border);
    font-size: 0.7rem;
    font-weight: 700;
    font-family: var(--font-mono);
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--text-primary);
    display: flex;
    align-items: center;
    gap: 6px;
    animation: float 3.5s ease-in-out var(--float-delay, 0s) infinite;
    transform: rotate(var(--sticker-rotate, 0deg));
    pointer-events: none;
    white-space: nowrap;
}

@keyframes float {

    0%,
    100% {
        transform: translateY(0px) rotate(var(--sticker-rotate, 0deg));
    }

    50% {
        transform: translateY(-10px) rotate(var(--sticker-rotate, 0deg));
    }
}

@media (max-width: 767px) {
    .hero__inner {
        grid-template-columns: 1fr;
        gap: 2.5rem;
    }

    .hero__visual {
        order: -1;
    }

    .hero__photo-frame {
        width: 220px;
        height: 260px;
    }
}
</style>