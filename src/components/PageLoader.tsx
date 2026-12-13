import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

interface PageLoaderProps {
  onComplete: () => void;
}

export default function PageLoader({ onComplete }: PageLoaderProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const completedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const finishOnce = () => {
      if (completedRef.current) return;
      completedRef.current = true;
      onCompleteRef.current();
    };

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      finishOnce();
      return;
    }

    let minElapsed = false;
    let pageReady = document.readyState === "complete";
    let exiting = false;

    const progressState = { value: 12 };

    const ctx = gsap.context(() => {
      gsap.from(".loader-eyebrow", {
        y: 10,
        opacity: 0,
        duration: 0.35,
        ease: "power2.out",
      });

      gsap.from(".loader-emblem", {
        scale: 0.86,
        opacity: 0,
        duration: 0.45,
        ease: "power3.out",
      });

      gsap.from(".loader-text", {
        y: 8,
        opacity: 0,
        duration: 0.38,
        delay: 0.08,
        ease: "power2.out",
      });

      gsap.to(".loader-bar-fill", {
        scaleX: 0.86,
        duration: 0.6,
        ease: "power2.out",
      });

      gsap.to(progressState, {
        value: 86,
        duration: 0.6,
        ease: "power2.out",
        onUpdate: () => setProgress(Math.round(progressState.value)),
      });
    }, overlayRef);

    const startExit = () => {
      if (exiting || completedRef.current) return;
      exiting = true;

      if (!overlayRef.current) {
        finishOnce();
        return;
      }

      gsap.to(progressState, {
        value: 100,
        duration: 0.2,
        ease: "power2.out",
        onUpdate: () => setProgress(Math.round(progressState.value)),
      });

      gsap.to(".loader-bar-fill", {
        scaleX: 1,
        duration: 0.2,
        ease: "power2.out",
      });

      gsap.to(".page-loader-content", {
        y: -18,
        opacity: 0,
        duration: 0.28,
        delay: 0.08,
        ease: "power2.in",
      });

      gsap.to(overlayRef.current, {
        yPercent: -100,
        duration: 0.5,
        delay: 0.16,
        ease: "power4.inOut",
        onComplete: finishOnce,
      });
    };

    const tryExit = () => {
      if (minElapsed && pageReady) {
        startExit();
      }
    };

    const handleLoad = () => {
      pageReady = true;
      tryExit();
    };

    if (!pageReady) {
      window.addEventListener("load", handleLoad, { once: true });
    }

    const minTimer = window.setTimeout(() => {
      minElapsed = true;
      tryExit();
    }, 450);

    // Failsafe guarantees the loader can never remain stuck
    const failsafeTimer = window.setTimeout(() => {
      pageReady = true;
      minElapsed = true;
      startExit();
    }, 1300);

    const hardUnmountTimer = window.setTimeout(finishOnce, 1950);

    return () => {
      window.clearTimeout(minTimer);
      window.clearTimeout(failsafeTimer);
      window.clearTimeout(hardUnmountTimer);
      window.removeEventListener("load", handleLoad);
      ctx.revert();
    };
  }, []);

  return (
    <div
      ref={overlayRef}
      className="page-loader"
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      <div className="page-loader-grid" aria-hidden="true" />
      <div className="page-loader-glow" aria-hidden="true" />

      <div className="page-loader-content">
        <span className="loader-eyebrow">JAYANTH N. // PORTFOLIO</span>

        <div className="loader-emblem" aria-hidden="true">
          <div className="loader-emblem-ring" />
          <span className="loader-initials">
            J<span>N</span>
          </span>
        </div>

        <div className="loader-progress-meta" aria-hidden="true">
          <div className="loader-track">
            <span className="loader-bar-fill" />
          </div>
          <span className="loader-counter">
            {String(progress).padStart(2, "0")}%
          </span>
        </div>

        <p className="loader-text">Building digital experiences...</p>
      </div>
    </div>
  );
}
