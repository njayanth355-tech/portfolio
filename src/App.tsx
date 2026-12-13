import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import {
  Github,
  Linkedin,
  Mail,
  ArrowUpRight,
  ArrowDown,
  Code2,
  Menu,
  X,
  Sparkles,
  FileText,
} from "lucide-react";
import HeroWorkspace from "./components/HeroWorkspace";
import CustomCursor from "./components/CustomCursor";
import NotFound from "./components/NotFound";
import PageLoader from "./components/PageLoader";
import About from "./components/About";
import Journey from "./components/Journey";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import SocialLinks from "./components/SocialLinks";
import Contact from "./components/Contact";
import {
  CONTACT_EMAIL,
  GITHUB_PROFILE_URL,
  LINKEDIN_PROFILE_URL,
} from "./data/projects";
import { developerProfile } from "./data/profile";
import { trapDialogFocus } from "./utils/trapDialogFocus";

const GitHubActivity = lazy(() => import("./components/GitHubActivity"));
const CertificationsAchievements = lazy(
  () => import("./components/CertificationsAchievements")
);
const Resume = lazy(() => import("./components/Resume"));

interface ChapterItem {
  id: string;
  index: string;
  label: string;
  summary: string;
}

const chapterItems: ChapterItem[] = [
  {
    id: "home",
    index: "00",
    label: "Home",
    summary: "Introduction & 3D developer workspace",
  },
  {
    id: "about",
    index: "01",
    label: "About",
    summary: "Developer overview & core interests",
  },
  {
    id: "education",
    index: "02",
    label: "Education",
    summary: "School, pre-university & SSIT B.E. ISE",
  },
  {
    id: "journey",
    index: "03",
    label: "Journey",
    summary: "10-track technical learning progression",
  },
  {
    id: "skills",
    index: "04",
    label: "Skills",
    summary: "Languages, web, MySQL, AI/ML & Git",
  },
  {
    id: "projects",
    index: "05",
    label: "Projects",
    summary: "ANNARAKSHA, SENTINEL AI, Canteen & more",
  },
  {
    id: "github",
    index: "06",
    label: "GitHub",
    summary: "Live GitHub statistics & recent activity",
  },
  {
    id: "social",
    index: "07",
    label: "Social",
    summary: "Beyond the Code — GitHub, LinkedIn, Instagram & X",
  },
  {
    id: "achievements",
    index: "08",
    label: "Certificates",
    summary: "Verified certificates & hackathon participation",
  },
  {
    id: "resume",
    index: "09",
    label: "Resume",
    summary: "Preview & download Jayanth_N_Resume.pdf",
  },
  {
    id: "contact",
    index: "10",
    label: "Contact",
    summary: "Formspree inquiry form & direct channels",
  },
];

const primaryNavIds = new Set([
  "about",
  "journey",
  "skills",
  "projects",
  "contact",
]);
const primaryNavItems = chapterItems.filter((item) =>
  primaryNavIds.has(item.id)
);

const marqueeTechnologies = [
  "C",
  "Java",
  "Python",
  "JavaScript",
  "TypeScript",
  "HTML",
  "CSS",
  "React",
  "Node.js",
  "Flask",
  "MySQL",
  "SQLite",
  "Tailwind CSS",
  "Vite",
  "GSAP",
  "Leaflet Maps",
  "Chart.js",
  "Git",
  "GitHub",
];

function SectionFallback() {
  return <div className="section-fallback" aria-hidden="true" />;
}

function isValidHomePath(pathname: string): boolean {
  const normalized = pathname.replace(/\/+$/, "") || "/";
  return normalized === "/" || normalized === "/index.html";
}

function App() {
  const heroRef = useRef<HTMLElement>(null);
  const drawerPanelRef = useRef<HTMLDivElement>(null);
  const indexButtonRef = useRef<HTMLButtonElement>(null);
  const closeIndexButtonRef = useRef<HTMLButtonElement>(null);
  const [pathname, setPathname] = useState(() => window.location.pathname);
  const [activeSection, setActiveSection] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [indexOpen, setIndexOpen] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [showLoader, setShowLoader] = useState(() => {
    if (typeof window === "undefined") return false;
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  const isNotFound = !isValidHomePath(pathname);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    document.title = isNotFound
      ? "404 — Page Not Found | Jayanth N"
      : "Jayanth N | Developer Portfolio";

    let robotsMeta = document.querySelector<HTMLMetaElement>(
      'meta[name="robots"]'
    );
    if (!robotsMeta) {
      robotsMeta = document.createElement("meta");
      robotsMeta.name = "robots";
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.content = isNotFound
      ? "noindex, nofollow"
      : "index, follow, max-image-preview:large";
  }, [isNotFound]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || developerProfile.animatedRoles.length <= 1) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % developerProfile.animatedRoles.length);
    }, 3200);

    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    if (isNotFound) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { clearProps: "transform,opacity" },
      });

      tl.from(".navbar-shell", {
        y: -24,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
      })
        .from(".hero-tag", { opacity: 0, y: 16, duration: 0.55 }, "-=0.35")
        .from(
          ".hero-title-line",
          {
            yPercent: 110,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "power4.out",
          },
          "-=0.25"
        )
        .from(".hero-role", { opacity: 0, y: 14, duration: 0.55 }, "-=0.45")
        .from(
          ".hero-animated-intro",
          { opacity: 0, y: 12, duration: 0.5 },
          "-=0.35"
        )
        .from(
          ".hero-description",
          { opacity: 0, y: 18, duration: 0.6 },
          "-=0.35"
        )
        .from(".hero-actions", { opacity: 0, y: 14, duration: 0.5 }, "-=0.35")
        .from(
          ".hero-visual",
          { opacity: 0, scale: 0.96, duration: 0.85, ease: "power3.out" },
          "-=0.65"
        );
    }, heroRef);

    return () => ctx.revert();
  }, [isNotFound]);

  useEffect(() => {
    if (isNotFound) return;

    const sectionIds = chapterItems.map((item) => item.id);

    const updateScrollState = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      setScrollProgress(ratio);

      const elements = sectionIds
        .map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => el !== null);

      if (elements.length === 0) return;

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;

      if (atBottom) {
        setActiveSection(sectionIds[sectionIds.length - 1]);
        return;
      }

      const anchorY = window.innerHeight * 0.32;
      let currentId = sectionIds[0];

      for (const el of elements) {
        if (el.getBoundingClientRect().top <= anchorY) {
          currentId = el.id;
        }
      }

      setActiveSection(currentId);
    };

    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState, { passive: true });
    updateScrollState();

    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [isNotFound]);

  useEffect(() => {
    if (!indexOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeIndexButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIndexOpen(false);
        indexButtonRef.current?.focus();
        return;
      }
      trapDialogFocus(drawerPanelRef.current, event);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [indexOpen]);

  const handleNavClick = (sectionId: string) => {
    setActiveSection(sectionId);
    setIndexOpen(false);
  };

  const handleBackHome = () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.history.pushState(null, "", "/");
    setPathname("/");
    setActiveSection("home");
    setIndexOpen(false);
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  const activeChapter =
    chapterItems.find((item) => item.id === activeSection) ?? chapterItems[0];

  if (isNotFound) {
    return (
      <>
        {showLoader && <PageLoader onComplete={() => setShowLoader(false)} />}
        <main>
          <div className="editorial-grain" aria-hidden="true" />
          <CustomCursor />
          <div className="background-grid" aria-hidden="true"></div>
          <div className="ambient ambient-one" aria-hidden="true"></div>
          <div className="ambient ambient-two" aria-hidden="true"></div>

          <NotFound attemptedPath={pathname} onBackHome={handleBackHome} />
        </main>
      </>
    );
  }

  return (
    <>
      {showLoader && <PageLoader onComplete={() => setShowLoader(false)} />}
      <main ref={heroRef}>
        <div className="editorial-grain" aria-hidden="true" />
        <CustomCursor />
        <div className="background-grid" aria-hidden="true"></div>
        <div className="ambient ambient-one" aria-hidden="true"></div>
        <div className="ambient ambient-two" aria-hidden="true"></div>

        <header className="navbar-shell">
          <nav className="navbar" aria-label="Primary navigation">
            <div className="nav-brand-group">
              <a
                href="#home"
                className="logo"
                onClick={() => handleNavClick("home")}
              >
                J<span>.</span>
              </a>
              <span className="nav-status-pill">SSIT · 2nd Year ISE</span>
            </div>

            <div className="nav-links">
              {primaryNavItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={activeSection === item.id ? "active" : undefined}
                  aria-current={activeSection === item.id ? "location" : undefined}
                  onClick={() => handleNavClick(item.id)}
                >
                  {item.label}
                </a>
              ))}
            </div>

            <div className="nav-controls">
              <a
                href="#contact"
                className="nav-contact"
                onClick={() => handleNavClick("contact")}
              >
                Let's Talk <ArrowUpRight size={15} aria-hidden="true" />
              </a>

              <button
                ref={indexButtonRef}
                type="button"
                className="nav-index-btn"
                aria-label="Open full chapter navigation index"
                aria-expanded={indexOpen}
                aria-controls="chapter-index-drawer"
                onClick={() => setIndexOpen(true)}
              >
                <span className="nav-index-count">{activeChapter.index}</span>
                <span className="nav-index-label">Index</span>
                <Menu size={16} aria-hidden="true" />
              </button>
            </div>
          </nav>

          <div className="scroll-progress-track" aria-hidden="true">
            <span
              className="scroll-progress-fill"
              style={{ transform: `scaleX(${scrollProgress.toFixed(4)})` }}
            />
          </div>
        </header>

        {indexOpen && (
          <div
            className="chapter-overlay-backdrop"
            onClick={() => {
              setIndexOpen(false);
              indexButtonRef.current?.focus();
            }}
          >
            <div
              id="chapter-index-drawer"
              ref={drawerPanelRef}
              className="chapter-overlay-panel"
              role="dialog"
              aria-modal="true"
              aria-labelledby="chapter-index-title"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="chapter-overlay-header">
                <div>
                  <span className="section-label">PORTFOLIO CHAPTER INDEX</span>
                  <h2 id="chapter-index-title">Navigate Sections</h2>
                </div>

                <button
                  ref={closeIndexButtonRef}
                  type="button"
                  className="chapter-close-btn"
                  aria-label="Close chapter navigation index"
                  onClick={() => {
                    setIndexOpen(false);
                    indexButtonRef.current?.focus();
                  }}
                >
                  <span>Close</span>
                  <X size={18} aria-hidden="true" />
                </button>
              </div>

              <nav className="chapter-grid" aria-label="All portfolio sections">
                {chapterItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className={`chapter-link-card${isActive ? " is-active" : ""}`}
                      aria-current={isActive ? "location" : undefined}
                      onClick={() => handleNavClick(item.id)}
                    >
                      <div className="chapter-link-top">
                        <span className="chapter-num">{item.index}</span>
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </div>
                      <span className="chapter-name">{item.label}</span>
                      <span className="chapter-desc">{item.summary}</span>
                    </a>
                  );
                })}
              </nav>

              <div className="chapter-overlay-footer">
                <a
                  href={GITHUB_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub (@njayanth355-tech)
                </a>
                <a
                  href={LINKEDIN_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
                <a
                  href={`${import.meta.env.BASE_URL}resume/Jayanth_N_Resume.pdf`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FileText size={13} aria-hidden="true" /> Resume PDF
                </a>
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </div>
            </div>
          </div>
        )}

        <section className="hero" id="home">
          <div className="hero-grid-stage">
            <div className="hero-content">
              <div className="hero-tag">
                <span className="status-dot" aria-hidden="true"></span>
                {developerProfile.institution.toUpperCase()} ·{" "}
                {developerProfile.yearBadge.toUpperCase()}
              </div>

              <h1 className="hero-title">
                <span className="hero-title-mask">
                  <span className="hero-title-line">
                    {developerProfile.name.split(" ")[0]}
                  </span>
                </span>{" "}
                <span className="hero-title-mask">
                  <span className="hero-title-line is-accent">
                    {developerProfile.name.split(" ")[1]}.
                  </span>
                </span>
              </h1>

              <p className="hero-role">{developerProfile.role}</p>

              <div className="hero-animated-intro" aria-live="polite">
                <Sparkles size={14} aria-hidden="true" />
                <span key={roleIndex} className="hero-animated-role">
                  {developerProfile.animatedRoles[roleIndex]}
                </span>
              </div>

              <p className="hero-description">
                {developerProfile.tagline} Exploring full-stack web engineering,
                data structures, and intelligent AI/ML solutions.
              </p>

              <div className="hero-actions">
                <a href="#projects" className="primary-btn">
                  View Projects <ArrowUpRight size={18} aria-hidden="true" />
                </a>

                <a
                  href={developerProfile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="secondary-btn"
                >
                  <Github size={16} aria-hidden="true" />
                  GitHub
                </a>

                <a href="#contact" className="secondary-btn">
                  Contact Me
                </a>
              </div>

              <div className="hero-socials">
                <a
                  href={GITHUB_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                >
                  <Github size={19} aria-hidden="true" />
                </a>

                <a
                  href={LINKEDIN_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                >
                  <Linkedin size={19} aria-hidden="true" />
                </a>

                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  aria-label={`Email ${CONTACT_EMAIL}`}
                >
                  <Mail size={19} aria-hidden="true" />
                </a>

                <span className="social-line" aria-hidden="true"></span>
                <span>CONNECT WITH ME</span>
              </div>
            </div>

            <div className="hero-visual">
              <div className="visual-label">
                <span>00 / INTERACTIVE 3D DEVELOPER WORKSPACE</span>
                <Code2 size={18} aria-hidden="true" />
              </div>

              <HeroWorkspace />

              <div className="visual-bottom">
                <span>DESIGN</span>
                <span>DEVELOP</span>
                <span>INNOVATE</span>
              </div>
            </div>
          </div>

          <div
            className="hero-marquee"
            aria-label="Technologies used across portfolio and projects"
          >
            <div className="hero-marquee-track">
              {marqueeTechnologies.map((tech) => (
                <span className="hero-marquee-item" key={`a-${tech}`}>
                  <span className="hero-marquee-dot" aria-hidden="true" />
                  {tech}
                </span>
              ))}
              {marqueeTechnologies.map((tech) => (
                <span
                  className="hero-marquee-item hero-marquee-duplicate"
                  aria-hidden="true"
                  key={`b-${tech}`}
                >
                  <span className="hero-marquee-dot" />
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="hero-bottom-meta">
            <a href="#about" className="scroll-indicator">
              <ArrowDown size={15} aria-hidden="true" />
              SCROLL TO EXPLORE
            </a>

            <div className="hero-index">PORTFOLIO — 2026</div>
          </div>
        </section>

        <About />

        <Journey />

        <Skills />

        <Projects />

        <div id="github" className="lazy-section-slot">
          <Suspense fallback={<SectionFallback />}>
            <GitHubActivity />
          </Suspense>
        </div>

        <SocialLinks />

        <div id="achievements" className="lazy-section-slot">
          <Suspense fallback={<SectionFallback />}>
            <CertificationsAchievements />
          </Suspense>
        </div>

        <div id="resume" className="lazy-section-slot">
          <Suspense fallback={<SectionFallback />}>
            <Resume />
          </Suspense>
        </div>

        <Contact />

        <footer className="site-footer site-footer-page">
          <div className="site-footer-inner">
            <span>JAYANTH N. — PORTFOLIO 2026</span>
            <nav
              aria-label="Footer links"
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "18px",
              }}
            >
              <a href="#about" onClick={() => handleNavClick("about")}>
                ABOUT
              </a>
              <a href="#projects" onClick={() => handleNavClick("projects")}>
                PROJECTS
              </a>
              <a href="#contact" onClick={() => handleNavClick("contact")}>
                CONTACT
              </a>
              <a
                href={GITHUB_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                GITHUB
              </a>
              <a
                href={LINKEDIN_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                LINKEDIN
              </a>
              <a href={`mailto:${CONTACT_EMAIL}`}>EMAIL</a>
              <a
                href={`${import.meta.env.BASE_URL}resume/Jayanth_N_Resume.pdf`}
                target="_blank"
                rel="noopener noreferrer"
              >
                RESUME
              </a>
            </nav>
            <button
              type="button"
              className="site-footer-top-btn"
              onClick={() => {
                const prefersReducedMotion = window.matchMedia(
                  "(prefers-reduced-motion: reduce)"
                ).matches;
                window.scrollTo({
                  top: 0,
                  behavior: prefersReducedMotion ? "auto" : "smooth",
                });
              }}
            >
              <span>Back to Top</span>
              <span aria-hidden="true">↑</span>
            </button>
          </div>
        </footer>
      </main>
    </>
  );
}

export default App;
