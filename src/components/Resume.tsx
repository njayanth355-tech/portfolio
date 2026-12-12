import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FileText,
  Download,
  Eye,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const RESUME_FILENAME = "Jayanth_N_Resume.pdf";
const RESUME_PATH = `${import.meta.env.BASE_URL}resume/${RESUME_FILENAME}`;

export default function Resume() {
  const sectionRef = useRef<HTMLElement>(null);
  const downloadTimerRef = useRef<number | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".resume-heading", {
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

      gsap.from(".resume-showcase-card", {
        y: 42,
        opacity: 0,
        duration: 0.85,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".resume-showcase-card",
          start: "top 84%",
          once: true,
        },
      });
    }, sectionRef);

    ScrollTrigger.refresh();
    return () => {
      ctx.revert();
      if (downloadTimerRef.current !== null) {
        window.clearTimeout(downloadTimerRef.current);
      }
    };
  }, []);

  const handleDownloadTrigger = () => {
    setIsDownloading(true);
    if (downloadTimerRef.current !== null) {
      window.clearTimeout(downloadTimerRef.current);
    }
    downloadTimerRef.current = window.setTimeout(() => {
      setIsDownloading(false);
      downloadTimerRef.current = null;
    }, 1100);
  };

  return (
    <section className="resume-section" ref={sectionRef}>
      <div className="resume-container">
        <div className="resume-heading">
          <span className="section-label">07 — MY RESUME</span>

          <h2>
            A little more <span>about me.</span>
          </h2>

          <p>
            Explore my technical background, projects, education and continuous
            learning journey.
          </p>
        </div>

        <div className="resume-showcase-card">
          <div className="resume-preview-pane">
            <div className="resume-pdf-card">
              <div className="resume-pdf-header">
                <div className="resume-doc-icon" aria-hidden="true">
                  <FileText size={26} />
                </div>

                <div className="resume-file-meta">
                  <span className="resume-file-name">{RESUME_FILENAME}</span>
                  <span className="resume-file-type">PDF Document · Ready</span>
                </div>

                <span className="resume-status-pill is-ready">
                  <CheckCircle2 size={13} aria-hidden="true" />
                  Available
                </span>
              </div>

              <div className="resume-pdf-sheet" aria-hidden="true">
                <div className="resume-sheet-top">
                  <div>
                    <span className="sheet-title">JAYANTH N.</span>
                    <span className="sheet-subtitle">
                      Information Science &amp; Engineering · SSIT
                    </span>
                  </div>
                  <Sparkles size={16} className="sheet-spark" />
                </div>

                <div className="resume-sheet-divider" />

                <div className="resume-sheet-lines">
                  <div className="sheet-line is-wide" />
                  <div className="sheet-line is-medium" />
                  <div className="sheet-line is-short" />
                </div>

                <div className="resume-sheet-chips">
                  <span>React</span>
                  <span>Python</span>
                  <span>Java</span>
                  <span>AI / ML</span>
                </div>

                <div className="resume-sheet-lines">
                  <div className="sheet-line is-medium" />
                  <div className="sheet-line is-wide" />
                </div>
              </div>
            </div>
          </div>

          <div className="resume-details-pane">
            <span className="card-label">CURRICULUM VITAE</span>

            <h3>Structured technical profile in PDF format.</h3>

            <p className="resume-details-copy">
              Covers my undergraduate engineering background at SSIT, core
              programming languages, full-stack web builds, and ongoing AI/ML
              work.
            </p>

            <ul className="resume-highlights">
              <li>
                Education: Undergraduate — Information Science &amp; Engineering
                (SSIT)
              </li>
              <li>
                Stack: C, Java, Python, JavaScript, React, Node.js, MySQL
              </li>
              <li>
                Projects: SENTINEL AI, Academic Ledger, SAMARTHA AI &amp; more
              </li>
            </ul>

            <div className="resume-actions">
              <a
                href={RESUME_PATH}
                download={RESUME_FILENAME}
                onClick={handleDownloadTrigger}
                className={`resume-btn resume-btn-download${
                  isDownloading ? " is-downloading" : ""
                }`}
              >
                <Download
                  size={17}
                  className="resume-download-icon"
                  aria-hidden="true"
                />
                <span>
                  {isDownloading ? "Downloading..." : "Download Resume"}
                </span>
              </a>

              <a
                href={RESUME_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="resume-btn resume-btn-view"
              >
                <Eye size={17} aria-hidden="true" />
                <span>View Resume</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
