import { useEffect, useRef } from "react";
import { gsap } from "gsap";

interface PageLoaderProps {
  onComplete: () => void;
}

export default function PageLoader({ onComplete }: PageLoaderProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const completedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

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

    const ctx = gsap.context(() => {
      gsap.from(".loader-emblem", {
        scale: 0.82,
        opacity: 0,
        duration: 0.45,
        ease: "power3.out",
      });

      gsap.from(".loader-text", {
        y: 10,
        opacity: 0,
        duration: 0.4,
        delay: 0.1,
        ease: "power2.out",
      });

      gsap.to(".loader-bar-fill", {
        scaleX: 0.85,
        duration: 0.65,
        ease: "power2.out",
      });
    }, overlayRef);

    const startExit = () => {
      if (exiting || completedRef.current) return;
      exiting = true;

      if (!overlayRef.current) {
        finishOnce();
        return;
      }

      gsap.to(".loader-bar-fill", {
        scaleX: 1,
        duration: 0.18,
        ease: "power2.out",
      });

      gsap.to(overlayRef.current, {
        opacity: 0,
        y: -12,
        duration: 0.38,
        delay: 0.08,
        ease: "power3.inOut",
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
    }, 420);

    // Failsafe guarantees the loader can never remain stuck
    const failsafeTimer = window.setTimeout(() => {
      pageReady = true;
      minElapsed = true;
      startExit();
    }, 1350);

    const hardUnmountTimer = window.setTimeout(finishOnce, 1850);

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
      <div className="page-loader-glow" aria-hidden="true" />

      <div className="page-loader-content">
        <div className="loader-emblem" aria-hidden="true">
          <div className="loader-emblem-ring" />
          <span className="loader-initials">
            J<span>N</span>
          </span>
        </div>

        <div className="loader-track" aria-hidden="true">
          <span className="loader-bar-fill" />
        </div>

        <p className="loader-text">Building digital experiences...</p>
      </div>
    </div>
  );
}
