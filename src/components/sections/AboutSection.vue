<script setup lang="ts">
import { useScrollReveal } from '@/composables/useScrollReveal'

const { observe } = useScrollReveal()

const softSkills = [
    'Comunicação','Problem-solving',
    'Autonomia', 'Colaboração', 'Aprendizado contínuo',
]
</script>

<template>
    <section id="about" class="about" aria-label="Sobre mim">
        <div :ref="(el) => observe(el as Element)" class="about__inner reveal">

            <div class="about__header">
                <h2 class="about__title">Sobre Mim</h2>
                <div class="about__title-line" aria-hidden="true" />
            </div>

            <div class="about__body">
                <p class="about__bio">
                    Sou Gabriel, desenvolvedor fullstack com 4 anos de experiência em Node.js e uma queda especial por
                    backend e automações — aquele tipo de solução que economiza horas de trabalho repetitivo e faz a
                    vida das pessoas ficarem mais leves.
                    <br> <br>
                    Tenho formação técnica em Informática, passei pela graduação em Ciência da Computação na UFRJ e
                    estou finalizando TADS esse ano. Na prática, trabalho com Node.js, TypeScript, APIs RESTful,
                    Puppeteer, Docker e Google Cloud. Uso IA como aliada no processo e sigo metodologias ágeis no dia a
                    dia.
                    <br> <br>
                    Fora do código, sou voluntário na minha igreja — onde já automatizei o envio de felicitações para os
                    membros e trabalhei com broadcast de mídia. Nas horas vagas, estou aprendendo baixo e explorando
                    projetos com Arduino. Casado e movido pela curiosidade de resolver problemas reais.
                    <br> <br>
                    Se você busca alguém que entrega solução, não só código, me chama — estou aberto a oportunidades
                    CLT, Freelance ou projetos.
                </p>

                <div class="about__skills" aria-label="Soft skills">
                    <span v-for="skill in softSkills" :key="skill" class="about__skill-badge">
                        {{ skill }}
                    </span>
                </div>
            </div>

            <!-- Sticker decorativo -->
            <div class="about__sticker" aria-hidden="true">
                &lt;/code&gt;
            </div>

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

/* Sticker decorativo */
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