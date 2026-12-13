import { useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ArrowUpRight } from "lucide-react";
import { GITHUB_PROFILE_URL, LINKEDIN_PROFILE_URL } from "../data/projects";
import { useScrollReveal } from "../animations/useScrollReveal";
import { usePointerTilt } from "../animations/usePointerTilt";

interface SocialPlatformItem {
  id: string;
  name: string;
  handle: string;
  description: string;
  url: string;
  ariaLabel: string;
  icon: ReactNode;
}

function GitHubLogo() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .5C5.649.5.5 5.649.5 12c0 5.084 3.292 9.397 7.863 10.919.575.106.785-.249.785-.554 0-.273-.01-1.178-.016-2.138-3.198.695-3.873-1.356-3.873-1.356-.523-1.328-1.277-1.682-1.277-1.682-1.044-.714.079-.699.079-.699 1.154.081 1.762 1.185 1.762 1.185 1.026 1.758 2.692 1.25 3.348.956.104-.743.402-1.25.731-1.537-2.553-.291-5.238-1.277-5.238-5.684 0-1.255.449-2.281 1.185-3.085-.119-.291-.513-1.46.112-3.043 0 0 .966-.309 3.163 1.179a11.01 11.01 0 0 1 2.88-.387c.977.005 1.961.132 2.88.387 2.196-1.488 3.16-1.179 3.16-1.179.627 1.583.233 2.752.114 3.043.738.804 1.183 1.83 1.183 3.085 0 4.418-2.69 5.39-5.252 5.675.413.356.781 1.057.781 2.131 0 1.539-.014 2.779-.014 3.157 0 .308.207.666.791.553C20.211 21.393 23.5 17.082 23.5 12 23.5 5.649 18.351.5 12 .5Z" />
    </svg>
  );
}

function LinkedInLogo() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="21"
      height="21"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
    </svg>
  );
}

function InstagramLogo() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="21"
      height="21"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5Zm9.65 1.45a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4Z" />
    </svg>
  );
}

function XLogo() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932L18.901 1.153ZM17.61 20.644h2.039L6.486 3.24H4.298L17.61 20.644Z" />
    </svg>
  );
}

const socialPlatforms: SocialPlatformItem[] = [
  {
    id: "github",
    name: "GitHub",
    handle: "@njayanth355-tech",
    description: "Explore my projects and code.",
    url: GITHUB_PROFILE_URL,
    ariaLabel: "Visit Jayanth N on GitHub (@njayanth355-tech), opens in new tab",
    icon: <GitHubLogo />,
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    handle: "Professional Profile",
    description: "Let's connect professionally.",
    url: LINKEDIN_PROFILE_URL,
    ariaLabel: "Connect with Jayanth N on LinkedIn, opens in new tab",
    icon: <LinkedInLogo />,
  },
  {
    id: "instagram",
    name: "Instagram",
    handle: "@jayanth_n_07",
    description: "A glimpse beyond development.",
    url: "https://www.instagram.com/jayanth_n_07/",
    ariaLabel: "Follow Jayanth N on Instagram (@jayanth_n_07), opens in new tab",
    icon: <InstagramLogo />,
  },
  {
    id: "x",
    name: "X",
    handle: "@Jayanth07072007",
    description: "Technology, ideas and innovation.",
    url: "https://x.com/Jayanth07072007",
    ariaLabel: "Follow Jayanth N on X (@Jayanth07072007), opens in new tab",
    icon: <XLogo />,
  },
];

export default function SocialLinks() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardTilt = usePointerTilt({ maxTiltX: 3.5, maxTiltY: 4.5 });

  useScrollReveal(sectionRef, (sectionEl) => {
    gsap.from(".social-links-heading", {
      y: 28,
      duration: 0.75,
      ease: "power3.out",
      clearProps: "transform",
      scrollTrigger: {
        trigger: sectionEl,
        start: "top 92%",
        once: true,
      },
    });

    gsap.from(".social-link-card", {
      y: 24,
      duration: 0.65,
      stagger: 0.08,
      ease: "power3.out",
      clearProps: "transform",
      scrollTrigger: {
        trigger: ".social-links-grid",
        start: "top 92%",
        once: true,
      },
    });
  });

  return (
    <section
      id="social"
      className="social-links-section"
      aria-labelledby="beyond-the-code-heading"
      ref={sectionRef}
    >
      <div className="social-links-container">
        <div className="social-links-heading">
          <span className="section-label">06 — BEYOND THE CODE</span>

          <h2 id="beyond-the-code-heading">
            Beyond the <span>Code.</span>
          </h2>

          <p>
            Follow my open-source builds, professional milestones, and daily
            curiosity across platforms.
          </p>
        </div>

        <div className="social-links-grid">
          {socialPlatforms.map((platform, index) => (
            <a
              key={platform.id}
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={platform.ariaLabel}
              className="social-link-card"
              data-cursor="open"
              {...cardTilt}
            >
              <div className="social-link-card-top">
                <div className="social-link-icon" aria-hidden="true">
                  {platform.icon}
                </div>

                <div className="social-card-top-right">
                  <span className="social-index-tag">
                    NET // 0{index + 1}
                  </span>
                  <span className="social-link-arrow" aria-hidden="true">
                    <ArrowUpRight size={17} />
                  </span>
                </div>
              </div>

              <div className="social-link-body">
                <h3>{platform.name}</h3>
                <span className="social-link-handle">{platform.handle}</span>
                <p>{platform.description}</p>
              </div>

              <div className="social-link-footer">
                <span>Open Profile</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
