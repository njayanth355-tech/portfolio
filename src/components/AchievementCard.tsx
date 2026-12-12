import type { ReactNode } from "react";
import {
  GraduationCap,
  Cpu,
  Trophy,
  Rocket,
  ArrowUpRight,
  Clock,
} from "lucide-react";
import type {
  AchievementCategory,
  AchievementItem,
} from "../data/achievements";

interface AchievementCardProps {
  item: AchievementItem;
}

function getCategoryIcon(category: AchievementCategory): ReactNode {
  switch (category) {
    case "Academic":
      return <GraduationCap size={20} aria-hidden="true" />;
    case "Technical":
      return <Cpu size={20} aria-hidden="true" />;
    case "Hackathons":
      return <Trophy size={20} aria-hidden="true" />;
    case "Project Milestones":
      return <Rocket size={20} aria-hidden="true" />;
  }
}

export default function AchievementCard({ item }: AchievementCardProps) {
  return (
    <article
      className={`achievement-card${item.isPlaceholder ? " is-placeholder" : ""}`}
    >
      <div className="achievement-card-top">
        <span className="achievement-icon">
          {getCategoryIcon(item.category)}
        </span>

        <span
          className={`achievement-category-pill${
            item.isPlaceholder ? " is-pending" : ""
          }`}
        >
          {item.isPlaceholder && <Clock size={11} aria-hidden="true" />}
          {item.category}
        </span>
      </div>

      <h4>{item.title}</h4>
      <p>{item.description}</p>

      <div className="achievement-footer">
        <span className="achievement-meta">{item.meta}</span>

        {item.linkUrl && (
          <a
            href={item.linkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="achievement-link"
          >
            <span>{item.linkLabel ?? "View"}</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}
