import { useEffect, useState, type ReactNode } from "react";

interface StatCardProps {
  icon: ReactNode;
  label: string;
  value: number | null;
  detail: string;
  loading?: boolean;
  isVisible: boolean;
}

export default function StatCard({
  icon,
  label,
  value,
  detail,
  loading = false,
  isVisible,
}: StatCardProps) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (value === null || !isVisible) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || value === 0) {
      setDisplayValue(value);
      return;
    }

    let frameId = 0;
    const duration = 1100;
    const startTime = performance.now();

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(value * eased));

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      }
    };

    frameId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frameId);
  }, [value, isVisible]);

  return (
    <article className="github-stat-card">
      <div className="github-stat-top">
        <span className="github-stat-icon">{icon}</span>
        <span className="card-label">{label}</span>
      </div>

      <div className="github-stat-value" aria-live="polite">
        {loading ? (
          <span className="github-skeleton-value" aria-label="Loading" />
        ) : value !== null ? (
          displayValue.toLocaleString()
        ) : (
          "—"
        )}
      </div>

      <p className="github-stat-detail">{detail}</p>
    </article>
  );
}
