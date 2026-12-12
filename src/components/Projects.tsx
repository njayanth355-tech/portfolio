import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Github,
  ExternalLink,
  Eye,
  ArrowUpRight,
  ImageOff,
  X,
} from "lucide-react";
import {
  projects,
  GITHUB_PROFILE_URL,
  GITHUB_USERNAME,
  type ProjectItem,
  type ProjectStatus,
} from "../data/projects";

gsap.registerPlugin(ScrollTrigger);

function getStatusClass(status: ProjectStatus): string {
  switch (status) {
    case "Completed":
      return "is-completed";
    case "In Progress":
      return "is-in-progress";
    case "Planned":
      return "is-planned";
  }
}

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".projects-heading", {
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });

      gsap.from(".project-card", {
        y: 45,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".projects-grid",
          start: "top 82%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      lastTriggerRef.current?.focus();
    };
  }, [selectedProject]);

  const markImageFailed = (projectId: string) => {
    setFailedImages((prev) =>
      prev[projectId] ? prev : { ...prev, [projectId]: true }
    );
  };

  const renderProjectMedia = (project: ProjectItem, isModal = false) => {
    const hasImage = Boolean(project.imageUrl) && !failedImages[project.id];

    return (
      <div className={`project-media${isModal ? " is-modal" : ""}`}>
        {hasImage ? (
          <img
            src={project.imageUrl}
            alt={project.imageAlt}
            className="project-screenshot"
            width={640}
            height={400}
            loading="lazy"
            onError={() => markImageFailed(project.id)}
          />
        ) : (
          <div className="project-preview-placeholder">
            <div className="project-placeholder-glow" aria-hidden="true" />
            <span className="project-placeholder-icon" aria-hidden="true">
              <ImageOff size={22} />
            </span>
            <span className="project-placeholder-title">
              Preview Coming Soon
            </span>
            <span className="project-placeholder-path">
              public/images/projects/{project.imageFilename}
            </span>
          </div>
        )}

        <div className="project-media-badges">
          <span className="project-category-badge">{project.category}</span>
          <span
            className={`project-status-badge ${getStatusClass(project.status)}`}
          >
            <span className="project-status-dot" aria-hidden="true" />
            {project.status}
          </span>
        </div>
      </div>
    );
  };

  return (
    <section className="projects-section" id="projects" ref={sectionRef}>
      <div className="projects-container">
        <div className="projects-header-row">
          <div className="projects-heading">
            <span className="section-label">03 — PROJECTS</span>

            <h2>
              Things I've <span>built.</span>
            </h2>

            <p>
              A mix of live AI platforms, full-stack systems, and ongoing web
              builds focused on real-world problem solving and clean engineering.
            </p>
          </div>

          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="github-profile-btn"
          >
            <Github size={18} aria-hidden="true" />
            <span>@{GITHUB_USERNAME}</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article
              key={project.id}
              className={`project-card${project.featured ? " is-featured" : ""}`}
            >
              {renderProjectMedia(project)}

              <div className="project-card-body">
                <span className="project-index-line">
                  PROJECT {project.index}
                </span>

                <h3>{project.title}</h3>

                <p className="project-description">{project.description}</p>

                <div
                  className="project-tech-list"
                  aria-label="Technologies used"
                >
                  {project.technologies.map((tech) => (
                    <span className="project-tech-tag" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-actions">
                  <button
                    type="button"
                    className="project-btn project-btn-view"
                    onClick={(event) => {
                      lastTriggerRef.current = event.currentTarget;
                      setSelectedProject(project);
                    }}
                  >
                    <Eye size={15} aria-hidden="true" />
                    <span>View Project</span>
                  </button>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-btn project-btn-github"
                    >
                      <Github size={15} aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-btn project-btn-live"
                    >
                      <ExternalLink size={15} aria-hidden="true" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          className="project-modal-backdrop"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              ref={closeButtonRef}
              type="button"
              className="project-modal-close"
              aria-label="Close project preview"
              onClick={() => setSelectedProject(null)}
            >
              <X size={18} aria-hidden="true" />
            </button>

            {renderProjectMedia(selectedProject, true)}

            <div className="project-modal-body">
              <span className="project-index-line">
                PROJECT {selectedProject.index}
              </span>
              <h3 id="project-modal-title">{selectedProject.title}</h3>
              <p className="project-modal-desc">
                {selectedProject.description}
              </p>

              <div
                className="project-tech-list"
                aria-label="Technologies used"
              >
                {selectedProject.technologies.map((tech) => (
                  <span className="project-tech-tag" key={tech}>
                    {tech}
                  </span>
                ))}
              </div>

              <div className="project-modal-actions">
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-btn project-btn-github"
                  >
                    <Github size={16} aria-hidden="true" />
                    <span>GitHub Repository</span>
                  </a>
                )}

                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-btn project-btn-live"
                  >
                    <ExternalLink size={16} aria-hidden="true" />
                    <span>Live Demo</span>
                  </a>
                )}

                {!selectedProject.githubUrl && !selectedProject.liveUrl && (
                  <span className="project-modal-status-note">
                    Status: {selectedProject.status} — repository not yet
                    published on GitHub.
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
