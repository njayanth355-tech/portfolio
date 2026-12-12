import {
  User,
  GraduationCap,
  Github,
  Sparkles,
  BookOpen,
  ArrowUpRight,
} from "lucide-react";
import { developerProfile, PROFILE_PHOTO_URL } from "../data/profile";

export default function ProfileCard() {
  return (
    <article className="profile-card" aria-label="Developer profile">
      <div className="profile-identity-col">
        <div className="profile-avatar-frame">
          {PROFILE_PHOTO_URL ? (
            <img
              src={PROFILE_PHOTO_URL}
              alt={`${developerProfile.name} profile`}
              className="profile-avatar-img"
              width={112}
              height={128}
              loading="lazy"
            />
          ) : (
            <div className="profile-avatar-placeholder">
              <div className="profile-avatar-ring" aria-hidden="true" />
              <User size={30} className="profile-avatar-icon" aria-hidden="true" />
              <span className="profile-avatar-initials">JN</span>
              <span className="profile-avatar-note">Photo Placeholder</span>
            </div>
          )}
        </div>

        <div className="profile-meta-block">
          <span className="card-label">DEVELOPER PROFILE</span>
          <h3>{developerProfile.name}</h3>
          <p className="profile-role">{developerProfile.role}</p>

          <div className="profile-institution">
            <GraduationCap size={15} aria-hidden="true" />
            <span>{developerProfile.institution}</span>
          </div>

          <a
            href={developerProfile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="profile-github-btn"
          >
            <Github size={16} aria-hidden="true" />
            <span>github.com/{developerProfile.githubUsername}</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="profile-details-col">
        <p className="profile-intro">{developerProfile.intro}</p>

        <div className="profile-columns">
          <div className="profile-list-block">
            <div className="profile-list-title">
              <Sparkles size={15} aria-hidden="true" />
              <span>Technical Interests</span>
            </div>
            <ul>
              {developerProfile.technicalInterests.map((interest) => (
                <li key={interest}>{interest}</li>
              ))}
            </ul>
          </div>

          <div className="profile-list-block">
            <div className="profile-list-title">
              <BookOpen size={15} aria-hidden="true" />
              <span>Currently Learning</span>
            </div>
            <ul>
              {developerProfile.currentlyLearning.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </article>
  );
}
