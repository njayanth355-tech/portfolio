import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  GraduationCap,
  Building2,
  BookOpen,
  UserCheck,
  Terminal,
  Binary,
  Globe,
  Server,
  BrainCircuit,
  GitBranch,
} from "lucide-react";
import TimelineItem, { type JourneyMilestone } from "./TimelineItem";

gsap.registerPlugin(ScrollTrigger);

const milestones: JourneyMilestone[] = [
  {
    id: "programming-fundamentals",
    step: "01",
    title: "Programming fundamentals — C and Java",
    description:
      "Building core problem-solving intuition through procedural programming in C and object-oriented design principles in Java.",
    tags: ["C", "Java", "OOP", "Logic"],
    status: "Foundation",
    icon: <Terminal size={17} aria-hidden="true" />,
  },
  {
    id: "dsa",
    step: "02",
    title: "Data Structures and Algorithms",
    description:
      "Practicing algorithmic thinking, recursion, trees, graphs, and time-space complexity analysis to write efficient code.",
    tags: ["Arrays & Trees", "Graphs", "Problem Solving"],
    status: "Currently Learning",
    icon: <Binary size={17} aria-hidden="true" />,
  },
  {
    id: "web-development",
    step: "03",
    title: "Web Development — HTML, CSS, JavaScript and React",
    description:
      "Crafting responsive, interactive interfaces with semantic markup, modern CSS layouts, TypeScript/JavaScript, and React components.",
    tags: ["HTML", "CSS", "JavaScript", "React"],
    status: "Currently Learning",
    icon: <Globe size={17} aria-hidden="true" />,
  },
  {
    id: "backend-development",
    step: "04",
    title: "Backend Development — Python and Flask",
    description:
      "Developing server-side APIs, routing logic, and data-driven application backends using Python and Flask.",
    tags: ["Python", "Flask", "REST APIs"],
    status: "Currently Learning",
    icon: <Server size={17} aria-hidden="true" />,
  },
  {
    id: "ai-ml",
    step: "05",
    title: "Artificial Intelligence and Machine Learning",
    description:
      "Exploring machine learning workflows, intelligent systems, and practical AI integrations across real-world prototypes.",
    tags: ["AI / ML", "Python", "Intelligent Systems"],
    status: "Currently Learning",
    icon: <BrainCircuit size={17} aria-hidden="true" />,
  },
  {
    id: "git-github",
    step: "06",
    title: "Git, GitHub and software development",
    description:
      "Strengthening day-to-day engineering habits with version control, branching workflows, project structuring, and collaboration on GitHub.",
    tags: ["Git", "GitHub", "Workflows"],
    status: "Currently Learning",
    icon: <GitBranch size={17} aria-hidden="true" />,
  },
];

export default function Journey() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".journey-heading", {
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

      gsap.from(".education-overview-card", {
        y: 40,
        opacity: 0,
        duration: 0.85,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".journey-layout",
          start: "top 82%",
          once: true,
        },
      });

      gsap.from(".timeline-rail", {
        scaleY: 0,
        transformOrigin: "top center",
        duration: 1.1,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".journey-timeline",
          start: "top 82%",
          once: true,
        },
      });

      gsap.from(".timeline-item", {
        x: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".journey-timeline",
          start: "top 82%",
          once: true,
        },
      });
    }, sectionRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, []);

  return (
    <section className="journey-section" ref={sectionRef}>
      <div className="journey-container">
        <div className="journey-heading">
          <span className="section-label">06 — MY JOURNEY</span>

          <h2>
            The Journey <span>So Far.</span>
          </h2>

          <p>
            My academic foundation in Information Science and Engineering
            alongside the core technical areas I am actively learning and
            building with.
          </p>
        </div>

        <div className="journey-layout">
          <aside className="education-overview-card">
            <div className="education-card-top">
              <div className="about-card-icon">
                <GraduationCap size={24} aria-hidden="true" />
              </div>
              <span className="timeline-status is-learning">
                <span className="timeline-status-dot" aria-hidden="true" />
                Active Study
              </span>
            </div>

            <span className="card-label">EDUCATION</span>

            <h3>Sri Siddhartha Institute of Technology (SSIT)</h3>

            <dl className="education-meta-list">
              <div className="education-meta-row">
                <dt>
                  <BookOpen size={15} aria-hidden="true" />
                  <span>Branch</span>
                </dt>
                <dd>Information Science and Engineering</dd>
              </div>

              <div className="education-meta-row">
                <dt>
                  <UserCheck size={15} aria-hidden="true" />
                  <span>Current Status</span>
                </dt>
                <dd>Undergraduate Student</dd>
              </div>

              <div className="education-meta-row">
                <dt>
                  <Building2 size={15} aria-hidden="true" />
                  <span>University</span>
                </dt>
                <dd>Sri Siddhartha Academy of Higher Education</dd>
              </div>
            </dl>
          </aside>

          <div className="journey-timeline">
            <div className="timeline-rail" aria-hidden="true" />
            {milestones.map((item) => (
              <TimelineItem key={item.id} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
