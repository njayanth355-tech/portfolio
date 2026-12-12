import { useEffect, useRef } from "react";

const INTERACTIVE_SELECTOR =
  "a, button:not(:disabled), .project-card, .skill-pill, .github-stat-card, .timeline-card, .cert-card, .achievement-card, .profile-card";

export default function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const auraRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (!finePointer.matches || reducedMotion.matches) return;

    const ring = ringRef.current;
    const aura = auraRef.current;
    if (!ring || !aura) return;

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let auraX = -100;
    let auraY = -100;
    let frameId = 0;
    let visible = false;

    const tick = () => {
      ringX += (targetX - ringX) * 0.24;
      ringY += (targetY - ringY) * 0.24;
      auraX += (targetX - auraX) * 0.12;
      auraY += (targetY - auraY) * 0.12;

      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      aura.style.transform = `translate3d(${auraX}px, ${auraY}px, 0)`;

      frameId = requestAnimationFrame(tick);
    };

    const setInteractiveState = (target: EventTarget | null) => {
      const element = target instanceof Element ? target : null;
      const interactive = Boolean(element?.closest(INTERACTIVE_SELECTOR));
      ring.classList.toggle("is-interactive", interactive);
      aura.classList.toggle("is-interactive", interactive);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType && event.pointerType !== "mouse") return;

      targetX = event.clientX;
      targetY = event.clientY;

      if (!visible) {
        visible = true;
        ringX = targetX;
        ringY = targetY;
        auraX = targetX;
        auraY = targetY;
        ring.classList.add("is-visible");
        aura.classList.add("is-visible");
      }

      setInteractiveState(event.target);
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType && event.pointerType !== "mouse") return;
      ring.classList.add("is-pressed");
    };

    const handlePointerUp = () => {
      ring.classList.remove("is-pressed");
    };

    const handleHide = () => {
      visible = false;
      ring.classList.remove("is-visible", "is-interactive", "is-pressed");
      aura.classList.remove("is-visible", "is-interactive");
    };

    frameId = requestAnimationFrame(tick);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    document.addEventListener("mouseleave", handleHide);
    window.addEventListener("blur", handleHide);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      document.removeEventListener("mouseleave", handleHide);
      window.removeEventListener("blur", handleHide);
    };
  }, []);

  return (
    <div className="custom-cursor-layer" aria-hidden="true">
      <div ref={auraRef} className="cursor-aura" />
      <div ref={ringRef} className="cursor-ring" />
    </div>
  );
}
