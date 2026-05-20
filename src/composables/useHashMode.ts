import { watch } from "vue";
import { usePortfolioMode } from "./usePortfolioMode";
import type { PortfolioMode } from "@/types";

const VALID_MODES: PortfolioMode[] = ["todos", "web", "sistemas"];

function hashToMode(hash: string): PortfolioMode {
  // hash ex: "#/web" → "web"
  const segment = hash.replace(/^#\/?/, "").toLowerCase().trim();
  return (
    VALID_MODES.includes(segment as PortfolioMode) ? segment : "todos"
  ) as PortfolioMode;
}

function modeToHash(mode: PortfolioMode): string {
  return mode === "todos" ? "" : `#/${mode}`;
}

export function useHashMode() {
  const { currentMode, setMode } = usePortfolioMode();

  function init(): void {
    // 1. Aplica o modo do hash atual ao carregar
    const initial = hashToMode(window.location.hash);
    if (initial !== currentMode.value) setMode(initial);

    // 2. Escuta mudanças de hash (botão voltar/avançar do browser)
    window.addEventListener("hashchange", () => {
      const mode = hashToMode(window.location.hash);
      if (mode !== currentMode.value) setMode(mode);
    });

    // 3. Atualiza o hash quando o modo muda internamente
    //    (ex: usuário clica no SegmentedControl)
    watch(currentMode, (mode) => {
      const expectedHash = modeToHash(mode);
      // Evita pushState desnecessário que quebraria o histórico
      if (window.location.hash !== expectedHash) {
        history.replaceState(
          null,
          "",
          expectedHash || window.location.pathname,
        );
      }
    });
  }

  return { init };
}
