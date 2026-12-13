import { Award, Calendar, Building2, Eye, ImageOff } from "lucide-react";
import type { CertificationItem } from "../data/achievements";
import { usePointerTilt } from "../animations/usePointerTilt";

interface CertificationCardProps {
  item: CertificationItem;
  activeImageUrl: string | null;
  onImageError: (item: CertificationItem) => void;
  onInspect: (item: CertificationItem, trigger: HTMLButtonElement) => void;
}

export default function CertificationCard({
  item,
  activeImageUrl,
  onImageError,
  onInspect,
}: CertificationCardProps) {
  const hasImage = Boolean(activeImageUrl);
  const cardTilt = usePointerTilt({ maxTiltX: 3.5, maxTiltY: 4.5 });

  return (
    <article className="cert-card" {...cardTilt}>
      <div className="cert-preview-frame">
        {activeImageUrl ? (
          <img
            src={activeImageUrl}
            alt={item.imageAlt}
            className="cert-preview-img"
            loading="lazy"
            decoding="async"
            onError={() => onImageError(item)}
          />
        ) : (
          <div className="cert-preview-placeholder">
            <div className="cert-placeholder-icon" aria-hidden="true">
              <ImageOff size={20} />
            </div>
            <span className="cert-placeholder-title">
              Photo Not Found in Assets
            </span>
            <span className="cert-placeholder-path">
              public/images/certificates/{item.imageFilename}
            </span>
          </div>
        )}

        <span
          className={`cert-badge ${
            item.category === "Hackathons" ? "is-participation" : "is-verified"
          }`}
        >
          {item.badgeText}
        </span>
      </div>

      <div className="cert-card-content">
        <div className="cert-card-top">
          <span className="cert-icon" aria-hidden="true">
            <Award size={18} />
          </span>
          <span className="cert-category-tag">{item.category}</span>
        </div>

        <h4>{item.title}</h4>

        <div className="cert-meta">
          <span className="cert-meta-item">
            <Building2 size={14} aria-hidden="true" />
            <span>{item.organization}</span>
          </span>

          <span className="cert-meta-item">
            <Calendar size={14} aria-hidden="true" />
            <span>{item.completionDate}</span>
          </span>
        </div>

        <p className="cert-description">{item.description}</p>

        <div className="cert-footer">
          <button
            type="button"
            className="cert-verify-btn"
            onClick={(event) => onInspect(item, event.currentTarget)}
          >
            <Eye size={15} aria-hidden="true" />
            <span>{hasImage ? "View Full Certificate" : "View Details"}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
