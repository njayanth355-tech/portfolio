import type { ReactNode } from "react";

export interface EducationStage {
  id: string;
  yearBadge: string;
  institution: string;
  qualification: string;
  statusLabel: string;
  subDetail?: string;
  isCurrent?: boolean;
  icon: ReactNode;
}

interface TimelineItemProps {
  item: EducationStage;
}

export default function TimelineItem({ item }: TimelineItemProps) {
  return (
    <article
      className={`timeline-item${item.isCurrent ? " is-current-institution" : ""}`}
    >
      <div className="timeline-marker" aria-hidden="true">
        <span
          className={`timeline-node${item.isCurrent ? " is-current" : ""}`}
        >
          {item.icon}
        </span>
      </div>

      <div className="timeline-card">
        <div className="timeline-card-top">
          <span className="timeline-year-badge">{item.yearBadge}</span>
          <span
            className={`timeline-status${
              item.isCurrent ? " is-learning" : " is-foundation"
            }`}
          >
            {item.isCurrent && (
              <span className="timeline-status-dot" aria-hidden="true" />
            )}
            {item.statusLabel}
          </span>
        </div>

        <h4>{item.institution}</h4>
        <p className="timeline-qualification">{item.qualification}</p>
        {item.subDetail && (
          <p className="timeline-subdetail">{item.subDetail}</p>
        )}
      </div>
    </article>
  );
}
