import type { ReactNode } from "react";

export interface JourneyMilestone {
  id: string;
  step: string;
  title: string;
  description: string;
  tags: string[];
  status: "Currently Learning" | "Foundation";
  icon: ReactNode;
}

interface TimelineItemProps {
  item: JourneyMilestone;
}

export default function TimelineItem({ item }: TimelineItemProps) {
  const isOngoing = item.status === "Currently Learning";

  return (
    <article className="timeline-item">
      <div className="timeline-marker" aria-hidden="true">
        <span className="timeline-node">{item.icon}</span>
      </div>

      <div className="timeline-card">
        <div className="timeline-card-top">
          <span className="timeline-step">STAGE {item.step}</span>
          <span
            className={`timeline-status${
              isOngoing ? " is-learning" : " is-foundation"
            }`}
          >
            <span className="timeline-status-dot" aria-hidden="true" />
            {item.status}
          </span>
        </div>

        <h4>{item.title}</h4>
        <p>{item.description}</p>

        <div className="timeline-tags">
          {item.tags.map((tag) => (
            <span className="timeline-tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
