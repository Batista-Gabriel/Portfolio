<script setup lang="ts">
import { ref, computed } from 'vue'
import SegmentedControl from '@/components/ui/SegmentedControl.vue'
import ThemeToggle from '@/components/ui/ThemeToggle.vue'
import { usePortfolioMode } from '@/composables/usePortfolioMode'
import { useActiveSection } from '@/composables/useActiveSection'
import type { PortfolioMode } from '@/types'

const { currentMode, setMode } = usePortfolioMode()
const { activeSection } = useActiveSection(['hero', 'about', 'skills', 'projects', 'contact'])

const mode = computed({
    get: () => currentMode.value,
    set: (val: PortfolioMode) => setMode(val),
})

const isMenuOpen = ref(false)

const navLinks = [
    { label: 'Início', href: '#hero', section: 'hero' },
    { label: 'Sobre', href: '#about', section: 'about' },
    { label: 'Projetos', href: '#projects', section: 'projects' },
    { label: 'Contato', href: '#contact', section: 'contact' },
]

const modeOptions = [
    { value: 'todos' as PortfolioMode, label: 'Todos' },
    { value: 'web' as PortfolioMode, label: 'Web' },
    { value: 'sistemas' as PortfolioMode, label: 'Sistemas' },
]

function closeMenu(): void {
    isMenuOpen.value = false
}
</script>

<template>
    <header class="navbar">
        <nav class="navbar__inner" aria-label="Navegação principal">

            <!-- Logo -->
            <a href="#hero" class="navbar__logo" aria-label="Ir para o início">
                <span class="navbar__logo-bracket">[</span>
                Gabriel.bat
                <span class="navbar__logo-bracket">]</span>
            </a>

            <!-- Links centrais — desktop -->
            <ul class="navbar__links" role="list">
                <li v-for="link in navLinks" :key="link.href">
                    <a :href="link.href" class="navbar__link"
                        :class="{ 'navbar__link--active': activeSection === link.section }"
                        :aria-current="activeSection === link.section ? 'page' : undefined">
                        {{ link.label }}
                    </a>
                </li>
            </ul>

            <!-- Controles direita -->
            <div class="navbar__controls">
                <SegmentedControl v-model="mode" :options="modeOptions" />
                <ThemeToggle />

                <!-- Botão hambúrguer — mobile -->
                <button class="navbar__hamburger" :aria-expanded="isMenuOpen" aria-controls="mobile-menu"
                    aria-label="Menu de navegação" @click="isMenuOpen = !isMenuOpen">
                    <span class="navbar__hamburger-line" :class="{ 'is-open': isMenuOpen }" />
                    <span class="navbar__hamburger-line" :class="{ 'is-open': isMenuOpen }" />
                    <span class="navbar__hamburger-line" :class="{ 'is-open': isMenuOpen }" />
                </button>
            </div>

        </nav>

        <!-- Drawer mobile -->
        <Transition name="drawer">
            <div v-if="isMenuOpen" id="mobile-menu" class="navbar__drawer" role="dialog" aria-label="Menu de navegação">
                <ul role="list">
                    <li v-for="link in navLinks" :key="link.href">
                        <a :href="link.href" class="navbar__drawer-link"
                            :class="{ 'navbar__drawer-link--active': activeSection === link.section }"
                            @click="closeMenu">
                            {{ link.label }}
                        </a>
                    </li>
                </ul>

                <div class="navbar__drawer-mode">
                    <SegmentedControl v-model="mode" :options="modeOptions" />
                </div>
            </div>
        </Transition>

    </header>
</template>

<style scoped>
.navbar {
    position: sticky;
    top: 0;
    z-index: 100;
    background-color: var(--bg-primary);
    border-bottom: var(--border-width) solid var(--border);
    transition: background-color var(--transition-base), border-color var(--transition-base);
}

.navbar__inner {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1.5rem;
    height: 60px;
    display: flex;
    align-items: center;
    gap: 2rem;
}

/* Logo */
.navbar__logo {
    font-family: var(--font-mono);
    font-size: 1.1rem;
    font-weight: 700;
    color: var(--text-primary);
    text-decoration: none;
    flex-shrink: 0;
    transition: color var(--transition-fast);
}

.navbar__logo:hover {
    color: var(--color-accent);
}

.navbar__logo-bracket {
    color: var(--color-accent);
    transition: color var(--transition-base);
}

/* Links desktop */
.navbar__links {
    display: flex;
    list-style: none;
    gap: 0.25rem;
    flex: 1;
}

.navbar__link {
    display: block;
    padding: 6px 12px;
    font-size: 0.85rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--text-secondary);
    text-decoration: none;
    transition: color var(--transition-fast), background-color var(--transition-fast);
    border: var(--border-width) solid transparent;
}

.navbar__link:hover {
    color: var(--text-primary);
    border-color: var(--border);
}

/* Link ativo: indicador visual no fundo com accent */
.navbar__link--active {
    color: var(--text-primary);
    border-color: var(--border);
    background-color: var(--color-accent);
    color: var(--accent-text);
    transition: background-color var(--transition-base), color var(--transition-base);
}

/* Controles */
.navbar__controls {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    flex-shrink: 0;
}

/* Hambúrguer */
.navbar__hamburger {
    display: none;
    flex-direction: column;
    justify-content: center;
    gap: 5px;
    width: 40px;
    height: 40px;
    padding: 8px;
    background: none;
    border: var(--border-width) solid var(--border);
    cursor: pointer;
    box-shadow: 2px 2px 0 var(--border);
}

.navbar__hamburger-line {
    display: block;
    width: 100%;
    height: 2px;
    background-color: var(--text-primary);
    transition: transform 0.3s ease, opacity 0.3s ease;
    transform-origin: center;
}

/* Animação X quando aberto */
.navbar__hamburger-line:nth-child(1).is-open {
    transform: translateY(7px) rotate(45deg);
}

.navbar__hamburger-line:nth-child(2).is-open {
    opacity: 0;
}

.navbar__hamburger-line:nth-child(3).is-open {
    transform: translateY(-7px) rotate(-45deg);
}

/* Drawer mobile */
.navbar__drawer {
    border-top: var(--border-width) solid var(--border);
    background-color: var(--bg-primary);
    padding: 1.5rem;
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
}

.navbar__drawer ul {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
}

.navbar__drawer-link {
    display: block;
    padding: 10px 14px;
    font-size: 1rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--text-primary);
    text-decoration: none;
    border: var(--border-width) solid transparent;
    transition: border-color var(--transition-fast), background-color var(--transition-fast);
}

.navbar__drawer-link:hover {
    border-color: var(--border);
    background-color: var(--bg-surface);
}

.navbar__drawer-link--active {
    background-color: var(--color-accent);
    color: var(--accent-text);
    border-color: var(--color-accent);
}

.navbar__drawer-mode {
    display: flex;
    justify-content: flex-start;
}

/* Transição do drawer */
.drawer-enter-active,
.drawer-leave-active {
    transition: opacity 0.25s ease, transform 0.25s ease;
}

.drawer-enter-from,
.drawer-leave-to {
    opacity: 0;
    transform: translateY(-8px);
}

/* Mobile: esconde links desktop, mostra hambúrguer */
@media (max-width: 767px) {
    .navbar__links {
        display: none;
    }

    /* Esconde SegmentedControl da navbar no mobile (fica no drawer) */
    .navbar__controls :deep(.segmented-control) {
        display: none;
    }

    .navbar__hamburger {
        display: flex;
    }

    .navbar__inner {
        justify-content: space-between;
    }
}
</style>