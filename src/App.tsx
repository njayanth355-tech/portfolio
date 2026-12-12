import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import {
  Github,
  Linkedin,
  ArrowUpRight,
  ArrowDown,
  Code2,
  Menu,
  X,
} from "lucide-react";
import HeroWorkspace from "./components/HeroWorkspace";
import CustomCursor from "./components/CustomCursor";
import NotFound from "./components/NotFound";
import PageLoader from "./components/PageLoader";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import { GITHUB_PROFILE_URL, LINKEDIN_PROFILE_URL } from "./data/projects";
import { developerProfile } from "./data/profile";

const GitHubActivity = lazy(() => import("./components/GitHubActivity"));
const SocialLinks = lazy(() => import("./components/SocialLinks"));
const Journey = lazy(() => import("./components/Journey"));
const Resume = lazy(() => import("./components/Resume"));
const CertificationsAchievements = lazy(
  () => import("./components/CertificationsAchievements")
);

const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
  { id: "github", label: "GitHub" },
  { id: "journey", label: "Journey" },
  { id: "resume", label: "Resume" },
  { id: "achievements", label: "Achievements" },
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
  const [pathname, setPathname] = useState(() => window.location.pathname);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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
        y: -28,
        opacity: 0,
        duration: 0.75,
        ease: "power3.out",
      })
        .from(".hero-tag", { opacity: 0, y: 18, duration: 0.6 }, "-=0.35")
        .from(
          ".hero-title",
          { opacity: 0, y: 40, duration: 0.85, ease: "power4.out" },
          "-=0.3"
        )
        .from(".hero-role", { opacity: 0, y: 18, duration: 0.65 }, "-=0.5")
        .from(
          ".hero-description",
          { opacity: 0, y: 22, duration: 0.7 },
          "-=0.45"
        )
        .from(".hero-actions", { opacity: 0, y: 18, duration: 0.6 }, "-=0.4")
        .from(
          ".hero-visual",
          { opacity: 0, scale: 0.94, duration: 0.95, ease: "power3.out" },
          "-=0.7"
        );
    }, heroRef);

    return () => ctx.revert();
  }, [isNotFound]);

  useEffect(() => {
    if (isNotFound) return;

    const sectionIds = navItems.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const updateActiveByPosition = () => {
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

    const observer = new IntersectionObserver(updateActiveByPosition, {
      rootMargin: "-32% 0px -58% 0px",
      threshold: 0,
    });

    elements.forEach((el) => observer.observe(el));
    window.addEventListener("scroll", updateActiveByPosition, { passive: true });
    updateActiveByPosition();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateActiveByPosition);
    };
  }, [isNotFound]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth > 960) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const handleNavClick = (sectionId: string) => {
    setActiveSection(sectionId);
    setMobileMenuOpen(false);
  };

  const handleBackHome = () => {
    window.history.pushState(null, "", "/");
    setPathname("/");
    setActiveSection("home");
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (isNotFound) {
    return (
      <>
        {showLoader && <PageLoader onComplete={() => setShowLoader(false)} />}
        <main>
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
      <CustomCursor />
      <div className="background-grid" aria-hidden="true"></div>
      <div className="ambient ambient-one" aria-hidden="true"></div>
      <div className="ambient ambient-two" aria-hidden="true"></div>

      <header className="navbar-shell">
        <nav className="navbar" aria-label="Primary navigation">
          <a
            href="#home"
            className="logo"
            onClick={() => handleNavClick("home")}
          >
            J<span>.</span>
          </a>

          <div className="nav-links">
            {navItems.map((item) => (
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

          <a
            href="#contact"
            className="nav-contact"
            onClick={() => handleNavClick("contact")}
          >
            Let's Talk <ArrowUpRight size={16} aria-hidden="true" />
          </a>

          <button
            type="button"
            className="mobile-menu"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? (
              <X size={22} aria-hidden="true" />
            ) : (
              <Menu size={22} aria-hidden="true" />
            )}
          </button>
        </nav>

        <div
          id="mobile-navigation"
          className={`mobile-nav-drawer${mobileMenuOpen ? " is-open" : ""}`}
          aria-hidden={!mobileMenuOpen}
        >
          <div className="mobile-nav-links">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                tabIndex={mobileMenuOpen ? 0 : -1}
                className={activeSection === item.id ? "active" : undefined}
                aria-current={activeSection === item.id ? "location" : undefined}
                onClick={() => handleNavClick(item.id)}
              >
                {item.label}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            tabIndex={mobileMenuOpen ? 0 : -1}
            className="mobile-nav-cta"
            onClick={() => handleNavClick("contact")}
          >
            <span>Let's Talk</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-content">
          <div className="hero-tag">
            <span className="status-dot" aria-hidden="true"></span>
            {developerProfile.institution.toUpperCase()}
          </div>

          <h1 className="hero-title">
            {developerProfile.name.split(" ")[0]}{" "}
            <span>{developerProfile.name.split(" ")[1]}.</span>
          </h1>

          <p className="hero-role">{developerProfile.role}</p>

          <p className="hero-description">
            {developerProfile.tagline} Building responsive full-stack web
            applications and exploring intelligent AI/ML solutions.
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

            {LINKEDIN_PROFILE_URL ? (
              <a
                href={LINKEDIN_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
              >
                <Linkedin size={19} aria-hidden="true" />
              </a>
            ) : (
              <a
                href="#contact"
                aria-label="LinkedIn (profile URL pending — view Contact section)"
                title="LinkedIn URL pending — see Contact section"
              >
                <Linkedin size={19} aria-hidden="true" />
              </a>
            )}

            <span className="social-line" aria-hidden="true"></span>
            <span>CONNECT WITH ME</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-label">
            <span>01 / CREATIVE DEVELOPER</span>
            <Code2 size={18} aria-hidden="true" />
          </div>

          <HeroWorkspace />

          <div className="visual-bottom">
            <span>DESIGN</span>
            <span>DEVELOP</span>
            <span>INNOVATE</span>
          </div>
        </div>

        <a href="#about" className="scroll-indicator">
          <ArrowDown size={16} aria-hidden="true" />
          SCROLL TO EXPLORE
        </a>

        <div className="hero-index">PORTFOLIO — 2026</div>
      </section>

      <About />

      <Skills />

      <Projects />

      <Contact />

      <div id="github" className="lazy-section-slot">
        <Suspense fallback={<SectionFallback />}>
          <GitHubActivity />
        </Suspense>
      </div>

      <div id="social" className="lazy-section-slot">
        <Suspense fallback={<SectionFallback />}>
          <SocialLinks />
        </Suspense>
      </div>

      <div id="journey" className="lazy-section-slot">
        <Suspense fallback={<SectionFallback />}>
          <Journey />
        </Suspense>
      </div>

      <div id="resume" className="lazy-section-slot">
        <Suspense fallback={<SectionFallback />}>
          <Resume />
        </Suspense>
      </div>

      <div id="achievements" className="lazy-section-slot">
        <Suspense fallback={<SectionFallback />}>
          <CertificationsAchievements />
        </Suspense>
      </div>

      <footer className="site-footer site-footer-page">
        <div className="site-footer-inner">
          <span>JAYANTH N. — PORTFOLIO 2026</span>
          <span>REACT · TYPESCRIPT · GSAP</span>
        </div>
      </footer>
    </main>
    </>
  );
}

export default App;
