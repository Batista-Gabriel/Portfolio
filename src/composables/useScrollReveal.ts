import { onMounted, onUnmounted, ref } from "vue";

interface ScrollRevealOptions {
  threshold?: number; // % do elemento visível para disparar (0–1)
  rootMargin?: string; // margem extra ao redor do viewport
  once?: boolean; // animar só na primeira vez?
}

export function useScrollReveal(options: ScrollRevealOptions = {}) {
  const {
    threshold = 0.15,
    rootMargin = "0px 0px -40px 0px",
    once = true,
  } = options;

  const elements = ref<Element[]>([]);
  let observer: IntersectionObserver | null = null;

  function observe(el: Element | null): void {
    if (!el || elements.value.includes(el)) return;
    elements.value.push(el);
    observer?.observe(el);
  }

  onMounted(() => {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            if (once) observer?.unobserve(entry.target);
          } else if (!once) {
            entry.target.classList.remove("revealed");
          }
        });
      },
      { threshold, rootMargin },
    );

    // Observa elementos já registrados antes do mount
    elements.value.forEach((el) => observer!.observe(el));
  });

  onUnmounted(() => {
    observer?.disconnect();
  });

  return { observe };
}
