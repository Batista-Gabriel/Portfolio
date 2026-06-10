import { ref, computed, watch, readonly } from "vue";
import type { Locale, TranslationSchema } from "./types";
import { pt } from "./locales/pt";
import { en } from "./locales/en";
import { es } from "./locales/es";

// ----- CONSTANTES -----
const STORAGE_KEY = "portfolio-locale";
const VALID_LOCALES: Locale[] = ["pt", "en", "es"];
const FALLBACK: Locale = "pt";

const locales: Record<Locale, TranslationSchema> = { pt, en, es };

// ----- ESTADO (singleton) -----
const currentLocale = ref<Locale>(FALLBACK);

// ----- DETECÇÃO DO NAVEGADOR -----
function detectBrowserLocale(): Locale {
  // navigator.language retorna ex: "pt-BR", "en-US", "es-419"
  // Pegamos só o prefixo de 2 letras e verificamos se é suportado
  const lang = navigator.language?.split("-")[0].toLowerCase() as Locale;
  return VALID_LOCALES.includes(lang) ? lang : FALLBACK;
}

// ----- INICIALIZAÇÃO -----
function init(): void {
  const stored = localStorage.getItem(STORAGE_KEY) as Locale | null;

  if (stored && VALID_LOCALES.includes(stored)) {
    currentLocale.value = stored;
  } else {
    currentLocale.value = detectBrowserLocale();
  }

  applyLang();
}

// Atualiza o atributo lang do <html> — importante para
// acessibilidade (leitores de tela usam isso para pronunciar)
function applyLang(): void {
  document.documentElement.setAttribute("lang", currentLocale.value);
}

// Persiste e aplica sempre que o locale muda
watch(currentLocale, (locale) => {
  localStorage.setItem(STORAGE_KEY, locale);
  applyLang();
});

// ----- API PÚBLICA -----
export function useI18n() {
  // t é o objeto de traduções completo para o locale ativo.
  // Tipado como TranslationSchema — o editor autocompleta
  // e o TypeScript avisa se uma chave não existe.
  const t = computed<TranslationSchema>(() => locales[currentLocale.value]);

  function setLocale(locale: Locale): void {
    if (VALID_LOCALES.includes(locale)) {
      currentLocale.value = locale;
    }
  }

  return {
    t,
    currentLocale: readonly(currentLocale),
    setLocale,
    init,
    locales: VALID_LOCALES,
  };
}
