import { useEffect, useRef, type MouseEvent } from "react";
import { gsap } from "gsap";
import { ArrowLeft, Compass, Terminal } from "lucide-react";

interface NotFoundProps {
  attemptedPath: string;
  onBackHome: () => void;
}

export default function NotFound({
  attemptedPath,
  onBackHome,
}: NotFoundProps) {
  const pageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { clearProps: "transform,opacity" },
      });

      tl.from(".not-found-badge", {
        y: 16,
        opacity: 0,
        duration: 0.55,
        ease: "power3.out",
      })
        .from(
          ".not-found-code",
          {
            y: 36,
            scale: 0.94,
            opacity: 0,
            duration: 0.85,
            ease: "power4.out",
          },
          "-=0.3"
        )
        .from(
          ".not-found-message",
          { y: 20, opacity: 0, duration: 0.65, ease: "power3.out" },
          "-=0.45"
        )
        .from(
          ".not-found-subtext",
          { y: 16, opacity: 0, duration: 0.55 },
          "-=0.4"
        )
        .from(
          ".not-found-terminal",
          { y: 24, opacity: 0, duration: 0.7, ease: "power3.out" },
          "-=0.35"
        )
        .from(
          ".not-found-actions",
          { y: 18, opacity: 0, duration: 0.55 },
          "-=0.35"
        );

      gsap.to(".not-found-orbit", {
        y: -8,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const handleHomeClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }

    event.preventDefault();
    onBackHome();
  };

  return (
    <section
      className="not-found-section"
      aria-labelledby="not-found-title"
      ref={pageRef}
    >
      <div className="not-found-card">
        <div className="not-found-glow" aria-hidden="true" />

        <div className="not-found-badge">
          <Compass size={14} aria-hidden="true" />
          <span>ERROR 404 · ROUTE NOT FOUND</span>
        </div>

        <h1 id="not-found-title" className="not-found-code">
          <span className="not-found-digit">4</span>
          <span className="not-found-digit is-accent not-found-orbit">0</span>
          <span className="not-found-digit">4</span>
        </h1>

        <h2 className="not-found-message">
          Looks like you've taken a wrong turn.
        </h2>

        <p className="not-found-subtext">
          The page or route you requested does not exist on this portfolio. Let's
          get you back to the main workspace.
        </p>

        <div className="not-found-terminal" aria-hidden="true">
          <div className="not-found-terminal-bar">
            <div className="editor-dots">
              <span />
              <span />
              <span />
            </div>
            <span className="not-found-terminal-title">
              <Terminal size={12} />
              route-resolver.ts
            </span>
          </div>

          <div className="not-found-terminal-body">
            <code>
              <span className="tok-kw">GET</span>{" "}
              <span className="tok-str">{attemptedPath || "/unknown"}</span>{" "}
              <span className="tok-op">→</span>{" "}
              <span className="not-found-status">404 Not Found</span>
            </code>
            <code>
              <span className="tok-prop">suggestion</span>
              <span className="tok-op">:</span>{" "}
              <span className="tok-fn">navigate</span>(
              <span className="tok-str">"/"</span>)
              <span className="editor-cursor" />
            </code>
          </div>
        </div>

        <div className="not-found-actions">
          <a
            href="/"
            onClick={handleHomeClick}
            className="primary-btn not-found-home-btn"
          >
            <ArrowLeft size={17} aria-hidden="true" />
            <span>Back to Home</span>
          </a>
        </div>
      </div>
    </section>
  );
}
