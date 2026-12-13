import { useEffect, useRef, useState } from "react";

type CursorMode = "default" | "interactive" | "view" | "open";

const VIEW_SELECTOR = '[data-cursor="view"], .project-card, .cert-card';
const OPEN_SELECTOR =
  '[data-cursor="open"], .social-link-card, a[target="_blank"], .github-profile-btn, .profile-github-btn, .contact-action-btn';
const INTERACTIVE_SELECTOR =
  "a, button:not(:disabled), input, textarea, .skill-pill, .github-stat-card, .timeline-card, .achievement-card, .profile-card, .learning-area-card";

function resolveCursorMode(target: EventTarget | null): CursorMode {
  const element = target instanceof Element ? target : null;
  if (!element) return "default";

  // Check clickable external/open buttons before enclosing cards
  const openMatch = element.closest(OPEN_SELECTOR);
  if (openMatch) return "open";

  const viewMatch = element.closest(VIEW_SELECTOR);
  if (viewMatch) return "view";

  if (element.closest(INTERACTIVE_SELECTOR)) return "interactive";

  return "default";
}

export default function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const auraRef = useRef<HTMLDivElement>(null);
  const modeRef = useRef<CursorMode>("default");
  const [cursorMode, setCursorMode] = useState<CursorMode>("default");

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

    const syncCursorMode = (target: EventTarget | null) => {
      const nextMode = resolveCursorMode(target);
      if (nextMode !== modeRef.current) {
        modeRef.current = nextMode;
        setCursorMode(nextMode);
      }
      const isActive = nextMode !== "default";
      ring.classList.toggle("is-interactive", isActive);
      aura.classList.toggle("is-interactive", isActive);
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

      syncCursorMode(event.target);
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
      modeRef.current = "default";
      setCursorMode("default");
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

  const badgeLabel =
    cursorMode === "view" ? "VIEW" : cursorMode === "open" ? "OPEN" : null;

  return (
    <div className="custom-cursor-layer" aria-hidden="true">
      <div ref={auraRef} className="cursor-aura" />
      <div
        ref={ringRef}
        className={`cursor-ring${badgeLabel ? " has-badge" : ""}`}
        data-mode={cursorMode}
      >
        {badgeLabel && <span className="cursor-badge">{badgeLabel}</span>}
      </div>
    </div>
  );
}
