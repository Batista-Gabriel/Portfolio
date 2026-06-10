<script setup lang="ts">
import { usePortfolioMode } from '@/composables/usePortfolioMode'
import { useScrollReveal } from '@/composables/useScrollReveal'
import { useI18n } from '@/i18n'

const { activeConfig } = usePortfolioMode()
const { observe } = useScrollReveal()
const { t } = useI18n()

const contactLinks = [
  { label: 'Email', href: 'mailto:dev.gabrielbatista@gmail.com', icon: '✉' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/gabriel-batista-de-almeida-414934119/', icon: 'in' },
  { label: 'GitHub', href: 'https://github.com/Batista-Gabriel', icon: '<>' },
  { label: 'WhatsApp', href: 'https://wa.me/5521974243812', icon: '↗' },
]
</script>

<template>
  <section id="contact" class="contact" :aria-label="t.nav.contact">
    <div :ref="(el) => observe(el as Element)" class="contact__inner reveal">
      <h2 class="contact__heading">{{ activeConfig.contactHeading }}</h2>
      <p class="contact__sub">{{ t.contact.subtitle }}</p>
      <nav class="contact__links" :aria-label="t.contact.ariaNav">
        <a v-for="link in contactLinks" :key="link.label" :href="link.href" target="_blank" rel="noopener noreferrer"
          class="contact__link">
          <span class="contact__link-icon" aria-hidden="true">{{ link.icon }}</span>
          {{ link.label }}
        </a>
      </nav>
    </div>
  </section>
</template>

<style scoped>
.contact {
  padding: 5rem 1.5rem;
  border-top: var(--border-width) solid var(--border);
  text-align: center;
}

.contact__inner {
  max-width: 700px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
}

.contact__heading {
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 900;
  letter-spacing: -0.02em;
}

.contact__sub {
  font-size: 1rem;
  color: var(--text-secondary);
}

.contact__links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
  margin-top: 0.5rem;
}

.contact__link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 12px 20px;
  border: var(--border-width) solid var(--border);
  font-weight: 700;
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--text-primary);
  background-color: var(--bg-surface);
  text-decoration: none;
  box-shadow: 3px 3px 0 var(--border);
  transition: background-color var(--transition-fast), color var(--transition-fast), transform var(--transition-fast), box-shadow var(--transition-fast);
}

.contact__link:hover {
  background-color: var(--color-accent);
  color: var(--accent-text);
  transform: translate(-2px, -2px);
  box-shadow: 5px 5px 0 var(--border);
}

.contact__link-icon {
  font-family: var(--font-mono);
  font-weight: 700;
  font-size: 0.9rem;
}

@media (max-width: 480px) {
  .contact__links {
    flex-direction: column;
    align-items: stretch;
  }

  .contact__link {
    justify-content: center;
  }
}
</style>