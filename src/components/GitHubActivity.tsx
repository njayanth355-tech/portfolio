import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Github,
  FolderGit2,
  Users,
  UserPlus,
  Activity,
  ArrowUpRight,
  AlertCircle,
  GitCommitHorizontal,
} from "lucide-react";
import { GITHUB_PROFILE_URL, GITHUB_USERNAME } from "../data/projects";
import StatCard from "./StatCard";

gsap.registerPlugin(ScrollTrigger);

interface GitHubUserResponse {
  login: string;
  name: string | null;
  avatar_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
}

interface GitHubPublicEvent {
  id: string;
  type: string;
  repo: {
    name: string;
  };
  created_at: string;
}

function formatEventLabel(type: string): string {
  switch (type) {
    case "PushEvent":
      return "Pushed commits to";
    case "CreateEvent":
      return "Created repository or branch in";
    case "PullRequestEvent":
      return "Pull request activity in";
    case "IssuesEvent":
      return "Issue activity in";
    case "ForkEvent":
      return "Forked";
    case "WatchEvent":
      return "Starred";
    default:
      return "Contributed to";
  }
}

function formatEventDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  });
}

export default function GitHubActivity() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [profile, setProfile] = useState<GitHubUserResponse | null>(null);
  const [events, setEvents] = useState<GitHubPublicEvent[] | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".github-heading", {
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });

      gsap.from(".github-dashboard", {
        y: 40,
        opacity: 0,
        duration: 0.85,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".github-dashboard",
          start: "top 84%",
          once: true,
        },
      });
    }, sectionRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchGitHubData() {
      setLoading(true);
      setErrorMessage(null);

      try {
        const [profileResult, eventsResult] = await Promise.allSettled([
          fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
            signal: controller.signal,
            headers: { Accept: "application/vnd.github+json" },
          }),
          fetch(
            `https://api.github.com/users/${GITHUB_USERNAME}/events/public?per_page=100`,
            {
              signal: controller.signal,
              headers: { Accept: "application/vnd.github+json" },
            }
          ),
        ]);

        if (controller.signal.aborted) return;

        if (profileResult.status === "rejected") {
          throw new Error("Unable to reach the GitHub API right now.");
        }

        const profileRes = profileResult.value;
        if (!profileRes.ok) {
          if (profileRes.status === 403 || profileRes.status === 429) {
            throw new Error(
              "GitHub API rate limit reached for this network. Please view live stats directly on GitHub."
            );
          }
          throw new Error(`GitHub API returned status ${profileRes.status}.`);
        }

        const profileJson = (await profileRes.json()) as GitHubUserResponse;
        setProfile(profileJson);

        if (eventsResult.status === "fulfilled" && eventsResult.value.ok) {
          const eventsJson =
            (await eventsResult.value.json()) as GitHubPublicEvent[];
          setEvents(Array.isArray(eventsJson) ? eventsJson : []);
        } else {
          setEvents(null);
        }
      } catch (err) {
        if (controller.signal.aborted) return;
        const message =
          err instanceof Error
            ? err.message
            : "Unable to load GitHub statistics.";
        setErrorMessage(message);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchGitHubData();
    return () => controller.abort();
  }, []);

  const recentEvents = events ? events.slice(0, 4) : [];

  return (
    <section className="github-section" ref={sectionRef}>
      <div className="github-container">
        <div className="github-header-row">
          <div className="github-heading">
            <span className="section-label">05 — GITHUB ACTIVITY</span>

            <h2>
              My Code. <span>My Progress.</span>
            </h2>

            <p>
              Live developer metrics and recent public contribution activity
              fetched directly from the official GitHub REST API.
            </p>
          </div>

          <a
            href={profile?.html_url ?? GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="github-profile-btn"
          >
            <Github size={18} aria-hidden="true" />
            <span>View GitHub Profile</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>

        <div className="github-dashboard">
          <div className="github-profile-banner">
            <div className="github-identity">
              {profile?.avatar_url ? (
                <img
                  src={profile.avatar_url}
                  alt={`${profile.login} GitHub avatar`}
                  className="github-avatar"
                  width={58}
                  height={58}
                  loading="lazy"
                />
              ) : (
                <div className="github-avatar-fallback" aria-hidden="true">
                  <Github size={24} />
                </div>
              )}

              <div>
                <div className="github-handle-row">
                  <h3>{profile?.name || "Jayanth N."}</h3>
                  <span className="github-username-pill">
                    @{profile?.login ?? GITHUB_USERNAME}
                  </span>
                </div>
                <p className="github-bio">
                  {profile?.bio ||
                    "Building software engineering, full-stack web, and AI/ML projects."}
                </p>
              </div>
            </div>

            <div className="github-api-badge">
              <span
                className={`github-api-dot${errorMessage ? " is-error" : ""}`}
                aria-hidden="true"
              />
              <span>
                {loading
                  ? "SYNCING GITHUB API"
                  : errorMessage
                    ? "API UNAVAILABLE"
                    : "LIVE GITHUB DATA"}
              </span>
            </div>
          </div>

          {errorMessage && (
            <div className="github-error-banner" role="status">
              <AlertCircle size={18} aria-hidden="true" />
              <span>{errorMessage}</span>
              <a
                href={GITHUB_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="github-error-link"
              >
                Open @{GITHUB_USERNAME} <ArrowUpRight size={14} />
              </a>
            </div>
          )}

          <div className="github-stats-grid">
            <StatCard
              icon={<FolderGit2 size={21} aria-hidden="true" />}
              label="PUBLIC REPOSITORIES"
              value={profile ? profile.public_repos : null}
              detail="Public repositories hosted on GitHub"
              loading={loading}
              isVisible={isVisible}
            />

            <StatCard
              icon={<Users size={21} aria-hidden="true" />}
              label="FOLLOWERS"
              value={profile ? profile.followers : null}
              detail="Developers following my work"
              loading={loading}
              isVisible={isVisible}
            />

            <StatCard
              icon={<UserPlus size={21} aria-hidden="true" />}
              label="FOLLOWING"
              value={profile ? profile.following : null}
              detail="Accounts & builders I follow"
              loading={loading}
              isVisible={isVisible}
            />

            <StatCard
              icon={<Activity size={21} aria-hidden="true" />}
              label="PUBLIC ACTIVITY (90D)"
              value={events !== null ? events.length : null}
              detail={
                events !== null
                  ? "Recent public GitHub events recorded"
                  : "Public event feed unavailable"
              }
              loading={loading}
              isVisible={isVisible}
            />
          </div>

          {!loading && recentEvents.length > 0 && (
            <div className="github-activity-feed">
              <div className="github-feed-header">
                <span className="section-label">RECENT CONTRIBUTION FEED</span>
                <span className="github-feed-note">
                  Public events via api.github.com
                </span>
              </div>

              <div className="github-feed-list">
                {recentEvents.map((event) => (
                  <a
                    key={event.id}
                    href={`https://github.com/${event.repo.name}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="github-feed-item"
                  >
                    <span className="github-feed-icon" aria-hidden="true">
                      <GitCommitHorizontal size={16} />
                    </span>

                    <div className="github-feed-text">
                      <span className="github-feed-action">
                        {formatEventLabel(event.type)}{" "}
                        <strong>{event.repo.name}</strong>
                      </span>
                    </div>

                    <span className="github-feed-date">
                      {formatEventDate(event.created_at)}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
