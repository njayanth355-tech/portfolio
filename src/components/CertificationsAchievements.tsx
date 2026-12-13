import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Award, Building2, Calendar, ImageOff, X } from "lucide-react";
import {
  certifications,
  achievements,
  type CertificateCategory,
  type CertificationItem,
} from "../data/achievements";
import CertificationCard from "./CertificationCard";
import AchievementCard from "./AchievementCard";
import { useScrollReveal } from "../animations/useScrollReveal";
import { trapDialogFocus } from "../utils/trapDialogFocus";

type FilterOption = "All" | CertificateCategory;
const filterOptions: FilterOption[] = ["All", "Courses", "Workshops", "Hackathons"];

export default function CertificationsAchievements() {
  const sectionRef = useRef<HTMLElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const [candidateIndices, setCandidateIndices] = useState<
    Record<string, number>
  >({});
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(
    null
  );

  const visibleCertifications =
    activeFilter === "All"
      ? certifications
      : certifications.filter((item) => item.category === activeFilter);

  useScrollReveal(sectionRef, (sectionEl) => {
    gsap.from(".achievements-heading", {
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

    gsap.from(".cert-card", {
      y: 24,
      duration: 0.65,
      stagger: 0.08,
      ease: "power3.out",
      clearProps: "transform",
      scrollTrigger: {
        trigger: ".cert-grid",
        start: "top 92%",
        once: true,
      },
    });

    gsap.from(".achievement-card", {
      y: 24,
      duration: 0.65,
      stagger: 0.08,
      ease: "power3.out",
      clearProps: "transform",
      scrollTrigger: {
        trigger: ".achievements-grid",
        start: "top 92%",
        once: true,
      },
    });
  });

  useEffect(() => {
    if (!selectedCert) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedCert(null);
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
  }, [selectedCert]);

  const getActiveImageUrl = (item: CertificationItem): string | null => {
    const idx = candidateIndices[item.id] ?? 0;
    return item.imageCandidates[idx] ?? null;
  };

  const handleImageError = (item: CertificationItem) => {
    setCandidateIndices((prev) => {
      const currentIdx = prev[item.id] ?? 0;
      if (currentIdx >= item.imageCandidates.length) return prev;
      return { ...prev, [item.id]: currentIdx + 1 };
    });
  };

  const handleInspect = (item: CertificationItem, trigger: HTMLButtonElement) => {
    lastTriggerRef.current = trigger;
    setSelectedCert(item);
  };

  return (
    <section className="achievements-section" ref={sectionRef}>
      <div className="achievements-container">
        <div className="achievements-heading">
          <span className="section-label">
            07 — CERTIFICATIONS &amp; ACHIEVEMENTS
          </span>

          <h2>
            Learning. Building. <span>Growing.</span>
          </h2>

          <p>
            Verified courses, workshops, internal hackathon participation, and
            project milestones completed along my academic and developer journey.
          </p>
        </div>

        <div className="achievements-group">
          <div className="cert-gallery-header">
            <div className="group-header">
              <span className="section-label">CERTIFICATE GALLERY</span>
              <h3>Certificates &amp; Participation</h3>
            </div>

            <div
              className="cert-filter-bar"
              role="group"
              aria-label="Filter certificates by category"
            >
              {filterOptions.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setActiveFilter(option)}
                  className={`cert-filter-btn${
                    activeFilter === option ? " is-active" : ""
                  }`}
                  aria-pressed={activeFilter === option}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div className="cert-grid">
            {visibleCertifications.map((cert) => (
              <CertificationCard
                key={cert.id}
                item={cert}
                activeImageUrl={getActiveImageUrl(cert)}
                onImageError={handleImageError}
                onInspect={handleInspect}
              />
            ))}
          </div>
        </div>

        <div className="achievements-group">
          <div className="group-header">
            <span className="section-label">MILESTONES</span>
            <h3>Academic, Hackathon &amp; Project Highlights</h3>
          </div>

          <div className="achievements-grid">
            {achievements.map((item) => (
              <AchievementCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </div>

      {selectedCert && (
        <div
          className="project-modal-backdrop"
          onClick={() => setSelectedCert(null)}
        >
          <div
            ref={modalRef}
            className="project-modal cert-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              ref={closeButtonRef}
              type="button"
              className="project-modal-close"
              aria-label="Close certificate preview"
              onClick={() => setSelectedCert(null)}
            >
              <X size={18} aria-hidden="true" />
            </button>

            <div className="cert-modal-preview">
              {getActiveImageUrl(selectedCert) ? (
                <img
                  src={getActiveImageUrl(selectedCert) ?? undefined}
                  alt={selectedCert.imageAlt}
                  className="cert-modal-img"
                  onError={() => handleImageError(selectedCert)}
                />
              ) : (
                <div className="cert-preview-placeholder is-modal">
                  <div className="cert-placeholder-icon" aria-hidden="true">
                    <ImageOff size={24} />
                  </div>
                  <span className="cert-placeholder-title">
                    Certificate / Participation Photo Not Found
                  </span>
                  <span className="cert-placeholder-path">
                    Save your original image (<code>.png</code>, <code>.jpg</code>,{" "}
                    <code>.jpeg</code>, or <code>.webp</code>) in{" "}
                    <code>public/images/certificates/</code> as{" "}
                    <code>{selectedCert.imageFilename}</code>
                  </span>
                </div>
              )}
            </div>

            <div className="project-modal-body">
              <div className="cert-modal-pills">
                <span className="cert-badge is-verified">
                  {selectedCert.badgeText}
                </span>
                <span className="cert-category-tag">
                  {selectedCert.category}
                </span>
              </div>

              <h3 id="cert-modal-title">{selectedCert.title}</h3>

              <div className="cert-modal-meta">
                <span className="cert-meta-item">
                  <Building2 size={15} aria-hidden="true" />
                  <span>{selectedCert.organization}</span>
                </span>
                <span className="cert-meta-item">
                  <Calendar size={15} aria-hidden="true" />
                  <span>{selectedCert.completionDate}</span>
                </span>
                <span className="cert-meta-item">
                  <Award size={15} aria-hidden="true" />
                  <span>Verified Entry</span>
                </span>
              </div>

              <p className="project-modal-desc">{selectedCert.description}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
