import { Award, Calendar, Hash, ExternalLink, Clock } from "lucide-react";
import type { CertificationItem } from "../data/achievements";

interface CertificationCardProps {
  item: CertificationItem;
}

export default function CertificationCard({ item }: CertificationCardProps) {
  return (
    <article
      className={`cert-card${item.isPlaceholder ? " is-placeholder" : ""}`}
    >
      <div className="cert-card-top">
        <span className="cert-icon" aria-hidden="true">
          <Award size={20} />
        </span>

        <span
          className={`cert-badge${
            item.isPlaceholder ? " is-pending" : " is-verified"
          }`}
        >
          {item.isPlaceholder ? (
            <>
              <Clock size={12} aria-hidden="true" />
              Placeholder
            </>
          ) : (
            "Certificate"
          )}
        </span>
      </div>

      <h4>{item.title}</h4>
      <p className="cert-org">{item.organization}</p>

      <div className="cert-meta">
        <span className="cert-meta-item">
          <Calendar size={14} aria-hidden="true" />
          <span>{item.completionDate}</span>
        </span>

        {item.credentialId && (
          <span className="cert-meta-item">
            <Hash size={14} aria-hidden="true" />
            <span>{item.credentialId}</span>
          </span>
        )}
      </div>

      <div className="cert-footer">
        {item.verificationUrl && !item.isPlaceholder ? (
          <a
            href={item.verificationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="cert-verify-btn"
          >
            <span>Verify Credential</span>
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        ) : (
          <button
            type="button"
            disabled
            className="cert-verify-btn is-placeholder"
            title="Add verificationUrl in src/data/achievements.ts when ready"
          >
            <Clock size={14} aria-hidden="true" />
            <span>
              {item.isPlaceholder
                ? "Add Certificate Details"
                : "Verification Link Optional"}
            </span>
          </button>
        )}
      </div>
    </article>
  );
}
