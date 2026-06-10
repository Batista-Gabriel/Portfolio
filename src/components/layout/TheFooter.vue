<script setup lang="ts">
import { computed } from 'vue'
import { usePortfolioMode } from '@/composables/usePortfolioMode'
import { useI18n } from '@/i18n'
import LocaleSelector from '../ui/LocaleSelector.vue'

const { activeConfig } = usePortfolioMode()
const { t } = useI18n()
const year = computed(() => new Date().getFullYear())
</script>

<template>
    <footer class="footer" :aria-label="t.nav.contact">
        <div class="footer__inner">
            <span class="footer__copy">© {{ year }} Gabriel Batista de Almeida — {{ t.footer.rights }}</span>
            <LocaleSelector />
            <span class="footer__mode" aria-live="polite">
                {{ t.footer.modeLabel }} <strong>{{ activeConfig.label }}</strong>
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