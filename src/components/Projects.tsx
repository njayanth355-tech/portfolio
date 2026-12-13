import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import {
  Github,
  ExternalLink,
  Eye,
  ArrowUpRight,
  ImageOff,
  X,
  Sparkles,
  CheckCircle2,
  Lock,
} from "lucide-react";
import {
  projects,
  GITHUB_PROFILE_URL,
  GITHUB_USERNAME,
  type ProjectItem,
  type ProjectStatus,
} from "../data/projects";
import { usePointerTilt } from "../animations/usePointerTilt";
import { useScrollReveal } from "../animations/useScrollReveal";
import { trapDialogFocus } from "../utils/trapDialogFocus";

type ProjectFilter = "All" | ProjectStatus;

const projectFilters: ProjectFilter[] = [
  "All",
  "Completed",
  "In Progress",
  "Planned",
];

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
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const [statusFilter, setStatusFilter] = useState<ProjectFilter>("All");
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const tiltHandlers = usePointerTilt({ maxTiltX: 4, maxTiltY: 5 });

  const visibleProjects =
    statusFilter === "All"
      ? projects
      : projects.filter((project) => project.status === statusFilter);

  const countByFilter = (filter: ProjectFilter): number =>
    filter === "All"
      ? projects.length
      : projects.filter((p) => p.status === filter).length;

  useScrollReveal(
    sectionRef,
    (sectionEl) => {
      gsap.from(".projects-heading", {
        y: 26,
        duration: 0.75,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionEl,
          start: "top 92%",
          once: true,
        },
      });

      gsap.from(".project-card", {
        y: 24,
        duration: 0.6,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".projects-grid",
          start: "top 92%",
          once: true,
        },
      });
    },
    { deps: [statusFilter] }
  );

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
        return;
      }
      trapDialogFocus(modalRef.current, event);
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
            decoding="async"
            onError={() => markImageFailed(project.id)}
          />
        ) : (
          <div className="project-preview-placeholder">
            <div className="project-placeholder-glow" aria-hidden="true" />
            <span className="project-placeholder-icon" aria-hidden="true">
              <ImageOff size={22} />
            </span>
            <span className="project-placeholder-title">
              Screenshot Pending
            </span>{" "}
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
            <span className="section-label">04 — PROJECTS</span>

            <h2>
              Things I've <span>built.</span>
            </h2>

            <p>
              Featured engineering builds, security monitoring prototypes,
              full-stack web systems, and upcoming AI concepts built with clean
              software architecture.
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

        <div className="projects-toolbar">
          <div
            className="editorial-filter-bar"
            role="group"
            aria-label="Filter projects by status"
          >
            {projectFilters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setStatusFilter(filter)}
                className={`editorial-filter-btn${
                  statusFilter === filter ? " is-active" : ""
                }`}
                aria-pressed={statusFilter === filter}
              >
                <span>{filter}</span>
                <span className="filter-count">{countByFilter(filter)}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              onMouseMove={tiltHandlers.onMouseMove}
              onMouseLeave={tiltHandlers.onMouseLeave}
              className={`project-card tilt-card${
                project.featured ? " is-featured" : ""
              }${project.spotlight ? " is-spotlight" : ""}`}
            >
              {renderProjectMedia(project)}

              <div className="project-card-body">
                <div className="project-card-meta-row">
                  <span className="project-index-line">
                    PROJECT {project.index}
                  </span>
                  {project.spotlight && (
                    <span className="project-spotlight-pill">
                      <Sparkles size={12} aria-hidden="true" />
                      Featured Case Study
                    </span>
                  )}
                </div>

                <h3>{project.title}</h3>

                <p className="project-description">{project.description}</p>

                {project.highlights && project.highlights.length > 0 && (
                  <ul className="project-highlights-list">
                    {project.highlights.map((point) => (
                      <li key={point}>
                        <CheckCircle2 size={13} aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {(project.repoNote || project.liveNote) && (
                  <p className="project-access-note">
                    <Lock size={12} aria-hidden="true" />
                    <span>{project.repoNote ?? project.liveNote}</span>
                  </p>
                )}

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
                    <Eye size={14} aria-hidden="true" />
                    <span>View Project</span>
                  </button>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-btn project-btn-github"
                    >
                      <Github size={14} aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-btn project-btn-live"
                      title={project.liveNote ?? "Open live deployment"}
                    >
                      <ExternalLink size={14} aria-hidden="true" />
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
            ref={modalRef}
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

              {selectedProject.highlights &&
                selectedProject.highlights.length > 0 && (
                  <ul className="project-highlights-list is-modal">
                    {selectedProject.highlights.map((point) => (
                      <li key={point}>
                        <CheckCircle2 size={14} aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}

              {(selectedProject.repoNote || selectedProject.liveNote) && (
                <p className="project-access-note is-modal">
                  <Lock size={13} aria-hidden="true" />
                  <span>
                    {selectedProject.repoNote ?? selectedProject.liveNote}
                  </span>
                </p>
              )}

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
