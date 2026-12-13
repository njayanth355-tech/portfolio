import { useState } from "react";
import { GraduationCap, MapPin, User } from "lucide-react";
import { developerProfile, PROFILE_PHOTO_URL } from "../data/profile";

export default function HeroPortrait() {
  const [imageError, setImageError] = useState(false);
  const showPhoto = Boolean(PROFILE_PHOTO_URL) && !imageError;

  return (
    <div className="hero-portrait-card">
      <div className="hero-portrait-frame">
        <div className="hero-portrait-halo" aria-hidden="true" />
        {showPhoto ? (
          <img
            src={PROFILE_PHOTO_URL}
            alt={`${developerProfile.name} — ${developerProfile.role}`}
            className="hero-portrait-img"
            width={108}
            height={108}
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="hero-portrait-placeholder">
            <User size={22} className="hero-portrait-icon" aria-hidden="true" />
            <span className="hero-portrait-initials">JN</span>
            <span className="hero-portrait-note">Add Photo</span>
          </div>
        )}
      </div>

      <div className="hero-portrait-meta">
        <div className="hero-portrait-badge-row">
          <span className="hero-portrait-badge">
            <span className="status-dot" aria-hidden="true" />
            {developerProfile.yearBadge}
          </span>
          <span className="hero-portrait-location">
            <MapPin size={12} aria-hidden="true" />
            Tumkur, IN
          </span>
        </div>

        <p className="hero-portrait-name">{developerProfile.name}.</p>

        <p className="hero-portrait-inst">
          <GraduationCap size={14} aria-hidden="true" />
          <span>{developerProfile.institution}</span>
        </p>

        {!showPhoto && (
          <p className="hero-portrait-hint">
            Photo slot ready: add <code>public/images/jayanth.jpg</code>
          </p>
        )}
      </div>
    </div>
  );
}
