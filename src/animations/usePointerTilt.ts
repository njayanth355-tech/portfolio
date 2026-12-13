import { useCallback, type MouseEvent } from "react";

export interface PointerTiltOptions {
  maxTiltX?: number;
  maxTiltY?: number;
  disabled?: boolean;
}

export interface PointerTiltHandlers {
  onMouseMove: (event: MouseEvent<HTMLElement>) => void;
  onMouseLeave: (event: MouseEvent<HTMLElement>) => void;
}

function isTiltAllowed(): boolean {
  if (typeof window === "undefined") return false;
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const fineHover = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  ).matches;
  return fineHover && !reducedMotion;
}

/**
 * Provides lightweight CSS-variable 3D tilt handlers (`--tilt-x`, `--tilt-y`)
 * that automatically no-op on touch devices and when reduced motion is enabled.
 */
export function usePointerTilt({
  maxTiltX = 4.5,
  maxTiltY = 5.5,
  disabled = false,
}: PointerTiltOptions = {}): PointerTiltHandlers {
  const onMouseMove = useCallback(
    (event: MouseEvent<HTMLElement>) => {
      if (disabled || !isTiltAllowed()) return;

      const target = event.currentTarget;
      const rect = target.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const normX = (event.clientX - rect.left) / rect.width - 0.5;
      const normY = (event.clientY - rect.top) / rect.height - 0.5;

      target.style.setProperty("--tilt-x", `${(-normY * maxTiltX).toFixed(2)}deg`);
      target.style.setProperty("--tilt-y", `${(normX * maxTiltY).toFixed(2)}deg`);
    },
    [disabled, maxTiltX, maxTiltY]
  );

  const onMouseLeave = useCallback((event: MouseEvent<HTMLElement>) => {
    const target = event.currentTarget;
    target.style.setProperty("--tilt-x", "0deg");
    target.style.setProperty("--tilt-y", "0deg");
  }, []);

  return { onMouseMove, onMouseLeave };
}
