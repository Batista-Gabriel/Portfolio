import { ref, computed, watch, readonly } from "vue";
import type { PortfolioMode } from "@/types";
import { useI18n } from "@/i18n";

// Cores por modo — independentes de idioma
const accentColors: Record<PortfolioMode, { color: string; text: string }> = {
  todos: { color: "#2DE2E6", text: "#000000" },
  web: { color: "#FF0099", text: "#FFFFFF" },
  sistemas: { color: "#BC00DD", text: "#FFFFFF" },
};

const currentMode = ref<PortfolioMode>("todos");

function applyAccentColor(): void {
  const { color, text } = accentColors[currentMode.value];
  const root = document.documentElement;
  root.setAttribute("data-mode", currentMode.value);
  root.style.setProperty("--color-accent", color);
  root.style.setProperty("--accent-text", text);
}

function setMode(mode: PortfolioMode): void {
  currentMode.value = mode;
}

watch(currentMode, () => applyAccentColor(), { immediate: true });

export function usePortfolioMode() {
  const { t } = useI18n();

  // activeConfig agora é reativo ao idioma E ao modo
  const activeConfig = computed(() => t.value.modes[currentMode.value]);

  return {
    currentMode: readonly(currentMode),
    activeConfig,
    setMode,
  };
}
