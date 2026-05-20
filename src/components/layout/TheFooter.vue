<script setup lang="ts">
import { computed } from 'vue'
import { usePortfolioMode } from '@/composables/usePortfolioMode'

const { activeConfig } = usePortfolioMode()
const year = computed(() => new Date().getFullYear())
</script>

<template>
    <footer class="footer" aria-label="Rodapé">
        <div class="footer__inner">
            <span class="footer__copy">
                © {{ year }} Gabriel Batista de Almeida — Todos os direitos reservados.
            </span>
            <span class="footer__mode" aria-live="polite">
                Modo: <strong>{{ activeConfig.label }}</strong>
            </span>
        </div>
    </footer>
</template>

<style scoped>
.footer {
    border-top: var(--border-width) solid var(--border);
    padding: 1.25rem 1.5rem;
}

.footer__inner {
    max-width: 1200px;
    margin: 0 auto;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    font-size: 0.82rem;
    color: var(--text-secondary);
}

.footer__mode strong {
    color: var(--color-accent);
    transition: color var(--transition-base);
}

@media (max-width: 480px) {
    .footer__inner {
        flex-direction: column;
        text-align: center;
    }
}
</style>