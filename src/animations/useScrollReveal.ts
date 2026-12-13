import { useEffect, type DependencyList, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export interface ScrollRevealOptions {
  /**
   * Optional dependencies to re-run reveal setup when dynamic items change.
   */
  deps?: DependencyList;
  /**
   * Observe `document.body` height changes from lazy/API sections above.
   */
  observeResize?: boolean;
}

/**
 * Runs a GSAP ScrollTrigger reveal inside a scoped `gsap.context`, refreshing
 * triggers safely on document height changes and respecting `prefers-reduced-motion`.
 */
export function useScrollReveal(
  scopeRef: RefObject<HTMLElement | null>,
  buildAnimations: (scopeEl: HTMLElement) => void,
  options: ScrollRevealOptions = {}
): void {
  const { deps = [], observeResize = true } = options;

  useEffect(() => {
    const scopeEl = scopeRef.current;
    if (!scopeEl) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      buildAnimations(scopeEl);
    }, scopeRef);

    const resizeObserver =
      observeResize && typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            ScrollTrigger.refresh();
          })
        : null;

    resizeObserver?.observe(document.body);
    ScrollTrigger.refresh();

    return () => {
      resizeObserver?.disconnect();
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scopeRef, observeResize, ...deps]);
}
