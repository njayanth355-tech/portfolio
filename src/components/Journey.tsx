import { useRef, useState, type ReactNode } from "react";
import { gsap } from "gsap";
import {
  School,
  Landmark,
  GraduationCap,
  Terminal,
  Binary,
  Coffee,
  Braces,
  Palette,
  Atom,
  FileCode2,
  Server,
  BrainCircuit,
  GitBranch,
} from "lucide-react";
import TimelineItem, { type EducationStage } from "./TimelineItem";
import { useScrollReveal } from "../animations/useScrollReveal";

const educationStages: EducationStage[] = [
  {
    id: "chethana-vidya-mandira",
    yearBadge: "2022",
    institution: "Chethana Vidya Mandira",
    qualification: "SSLC / 10th Standard",
    statusLabel: "Completed · 2022",
    icon: <School size={18} aria-hidden="true" />,
  },
  {
    id: "vidyanidhi-pu-college",
    yearBadge: "2025",
    institution: "Vidyanidhi PU College",
    qualification: "Pre-University Education",
    statusLabel: "Completed · 2025",
    icon: <Landmark size={18} aria-hidden="true" />,
  },
  {
    id: "ssit-ise",
    yearBadge: "2025–Present",
    institution: "Sri Siddhartha Institute of Technology (SSIT)",
    qualification: "B.E. — Information Science & Engineering",
    subDetail: "Sri Siddhartha Academy of Higher Education",
    statusLabel: "2nd Year · Current",
    isCurrent: true,
    icon: <GraduationCap size={18} aria-hidden="true" />,
  },
];

type LearningStageFilter =
  | "All"
  | "Foundation"
  | "Building With"
  | "Currently Learning";

interface LearningArea {
  id: string;
  step: string;
  name: string;
  focus: string;
  stage: Exclude<LearningStageFilter, "All">;
  progress: number;
  icon: ReactNode;
}

const learningAreas: LearningArea[] = [
  {
    id: "c-programming",
    step: "01",
    name: "C Programming",
    focus: "Pointers, arrays, procedural logic & memory fundamentals",
    stage: "Foundation",
    progress: 82,
    icon: <Terminal size={16} aria-hidden="true" />,
  },
  {
    id: "dsa",
    step: "02",
    name: "Data Structures and Algorithms",
    focus: "Linear & non-linear structures, recursion & problem solving",
    stage: "Currently Learning",
    progress: 68,
    icon: <Binary size={16} aria-hidden="true" />,
  },
  {
    id: "java",
    step: "03",
    name: "Java",
    focus: "Object-oriented programming principles & structured design",
    stage: "Currently Learning",
    progress: 66,
    icon: <Coffee size={16} aria-hidden="true" />,
  },
  {
    id: "javascript",
    step: "04",
    name: "JavaScript",
    focus: "DOM interactivity, async workflows & modern ES syntax",
    stage: "Building With",
    progress: 76,
    icon: <Braces size={16} aria-hidden="true" />,
  },
  {
    id: "html-css",
    step: "05",
    name: "HTML and CSS",
    focus: "Semantic layouts, responsive Flexbox/Grid & visual craft",
    stage: "Building With",
    progress: 85,
    icon: <Palette size={16} aria-hidden="true" />,
  },
  {
    id: "react",
    step: "06",
    name: "React",
    focus: "Component architecture, hooks & TypeScript UI systems",
    stage: "Building With",
    progress: 75,
    icon: <Atom size={16} aria-hidden="true" />,
  },
  {
    id: "python",
    step: "07",
    name: "Python",
    focus: "Backend scripting, automation & data-driven prototyping",
    stage: "Building With",
    progress: 80,
    icon: <FileCode2 size={16} aria-hidden="true" />,
  },
  {
    id: "flask",
    step: "08",
    name: "Flask",
    focus: "REST APIs, template rendering & SQLite web backends",
    stage: "Building With",
    progress: 72,
    icon: <Server size={16} aria-hidden="true" />,
  },
  {
    id: "ai-ml",
    step: "09",
    name: "AI and Machine Learning",
    focus: "Anomaly detection prototypes & intelligent workflow concepts",
    stage: "Currently Learning",
    progress: 60,
    icon: <BrainCircuit size={16} aria-hidden="true" />,
  },
  {
    id: "git-github",
    step: "10",
    name: "Git and GitHub",
    focus: "Version control, commits, branching & repository publishing",
    stage: "Building With",
    progress: 78,
    icon: <GitBranch size={16} aria-hidden="true" />,
  },
];

const stageFilters: LearningStageFilter[] = [
  "All",
  "Foundation",
  "Building With",
  "Currently Learning",
];

export default function Journey() {
  const sectionRef = useRef<HTMLElement>(null);
  const [stageFilter, setStageFilter] = useState<LearningStageFilter>("All");

  const visibleAreas =
    stageFilter === "All"
      ? learningAreas
      : learningAreas.filter((area) => area.stage === stageFilter);

  useScrollReveal(sectionRef, (sectionEl) => {
    gsap.from(".journey-heading", {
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

    gsap.from(".timeline-rail", {
      scaleY: 0,
      transformOrigin: "top center",
      duration: 0.95,
      ease: "power2.out",
      clearProps: "transform",
      scrollTrigger: {
        trigger: ".journey-timeline",
        start: "top 90%",
        once: true,
      },
    });

    gsap.from(".timeline-item", {
      x: -16,
      duration: 0.6,
      stagger: 0.1,
      ease: "power3.out",
      clearProps: "transform",
      scrollTrigger: {
        trigger: ".journey-timeline",
        start: "top 90%",
        once: true,
      },
    });

    gsap.from(".learning-progress-fill", {
      scaleX: 0,
      transformOrigin: "left center",
      duration: 0.8,
      stagger: 0.05,
      ease: "power2.out",
      clearProps: "transform",
      scrollTrigger: {
        trigger: ".developer-learning-panel",
        start: "top 90%",
        once: true,
      },
    });
  });

  return (
    <section className="journey-section" id="education" ref={sectionRef}>
      <div className="journey-container">
        <div className="journey-heading">
          <span className="section-label">02 — MY JOURNEY</span>

          <h2>
            The Journey <span>So Far.</span>
          </h2>

          <p>
            My academic path from school to pursuing B.E. in Information Science
            &amp; Engineering at SSIT, paired with the core technologies I am
            actively learning and building with.
          </p>
        </div>

        <div className="journey-layout">
          <div className="education-timeline-column">
            <div className="journey-subhead">
              <span className="card-label">EDUCATION TIMELINE</span>
              <h3>Academic Milestones</h3>
            </div>

            <div className="journey-timeline">
              <div className="timeline-rail" aria-hidden="true" />
              {educationStages.map((item) => (
                <TimelineItem key={item.id} item={item} />
              ))}
            </div>
          </div>

          <div
            className="developer-learning-panel"
            id="journey"
            aria-label="Developer technical learning progression"
          >
            <div className="learning-panel-header">
              <div className="journey-subhead">
                <span className="card-label">DEVELOPER JOURNEY</span>
                <h3>Technical Learning Progression</h3>
              </div>

              <div
                className="editorial-filter-bar"
                role="group"
                aria-label="Filter learning tracks by stage"
              >
                {stageFilters.map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setStageFilter(filter)}
                    className={`editorial-filter-btn${
                      stageFilter === filter ? " is-active" : ""
                    }`}
                    aria-pressed={stageFilter === filter}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>

            <div className="learning-areas-list">
              {visibleAreas.map((area) => (
                <article className="learning-area-card" key={area.id}>
                  <div className="learning-area-top">
                    <div className="learning-area-title">
                      <span className="learning-area-icon" aria-hidden="true">
                        {area.icon}
                      </span>
                      <div>
                        <span className="learning-step-num">
                          TRACK {area.step}
                        </span>
                        <h4>{area.name}</h4>
                      </div>
                    </div>

                    <span
                      className={`timeline-status${
                        area.stage === "Currently Learning"
                          ? " is-learning"
                          : " is-foundation"
                      }`}
                    >
                      {area.stage === "Currently Learning" && (
                        <span
                          className="timeline-status-dot"
                          aria-hidden="true"
                        />
                      )}
                      {area.stage}
                    </span>
                  </div>

                  <p className="learning-area-focus">{area.focus}</p>

                  <div className="learning-progress-track" aria-hidden="true">
                    <span
                      className="learning-progress-fill"
                      style={{ width: `${area.progress}%` }}
                    />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
