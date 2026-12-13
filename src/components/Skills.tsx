import { useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import {
  Code2,
  Globe,
  Database,
  Wrench,
  BrainCircuit,
  GitBranch,
  Github,
  Terminal,
  Coffee,
  Braces,
  FileCode2,
  Palette,
  Atom,
  Server,
} from "lucide-react";
import { useScrollReveal } from "../animations/useScrollReveal";

interface SkillItem {
  name: string;
  tag: string;
  icon: ReactNode;
}

interface SkillCategory {
  index: string;
  title: string;
  subtitle: string;
  slotClass: string;
  categoryIcon: ReactNode;
  items: SkillItem[];
}

const skillCategories: SkillCategory[] = [
  {
    index: "STACK // 01",
    title: "Programming Languages",
    subtitle: "Core foundations & problem solving",
    slotClass: "is-wide-bento",
    categoryIcon: <Code2 size={20} aria-hidden="true" />,
    items: [
      {
        name: "C",
        tag: "Systems & Logic",
        icon: <Terminal size={19} aria-hidden="true" />,
      },
      {
        name: "Java",
        tag: "Object-Oriented",
        icon: <Coffee size={19} aria-hidden="true" />,
      },
      {
        name: "Python",
        tag: "AI & Scripting",
        icon: <FileCode2 size={19} aria-hidden="true" />,
      },
      {
        name: "JavaScript",
        tag: "Dynamic Web",
        icon: <Braces size={19} aria-hidden="true" />,
      },
    ],
  },
  {
    index: "STACK // 02",
    title: "Web Technologies",
    subtitle: "Modern interfaces & backend services",
    slotClass: "is-wide-bento",
    categoryIcon: <Globe size={20} aria-hidden="true" />,
    items: [
      {
        name: "HTML",
        tag: "Semantic Markup",
        icon: <Code2 size={19} aria-hidden="true" />,
      },
      {
        name: "CSS",
        tag: "Responsive Design",
        icon: <Palette size={19} aria-hidden="true" />,
      },
      {
        name: "React",
        tag: "Component UI",
        icon: <Atom size={19} aria-hidden="true" />,
      },
      {
        name: "Node.js",
        tag: "Server Runtime",
        icon: <Server size={19} aria-hidden="true" />,
      },
    ],
  },
  {
    index: "STACK // 03",
    title: "Database",
    subtitle: "Structured data & querying",
    slotClass: "is-compact-bento",
    categoryIcon: <Database size={20} aria-hidden="true" />,
    items: [
      {
        name: "MySQL",
        tag: "Relational SQL",
        icon: <Database size={19} aria-hidden="true" />,
      },
    ],
  },
  {
    index: "STACK // 04",
    title: "Tools & Interests",
    subtitle: "Intelligent systems & version control",
    slotClass: "is-span-bento",
    categoryIcon: <Wrench size={20} aria-hidden="true" />,
    items: [
      {
        name: "AI/ML",
        tag: "Intelligent Systems",
        icon: <BrainCircuit size={19} aria-hidden="true" />,
      },
      {
        name: "Git",
        tag: "Version Control",
        icon: <GitBranch size={19} aria-hidden="true" />,
      },
      {
        name: "GitHub",
        tag: "Collaboration",
        icon: <Github size={19} aria-hidden="true" />,
      },
    ],
  },
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);

  useScrollReveal(sectionRef, (sectionEl) => {
    gsap.from(".skills-heading", {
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

    gsap.from(".skills-category", {
      y: 24,
      duration: 0.65,
      stagger: 0.08,
      ease: "power3.out",
      clearProps: "transform",
      scrollTrigger: {
        trigger: ".skills-grid",
        start: "top 92%",
        once: true,
      },
    });
  });

  return (
    <section className="skills-section" id="skills" ref={sectionRef}>
      <div className="skills-container">
        <div className="skills-heading">
          <span className="section-label">03 — SKILLS</span>

          <h2>
            Technologies I <span>explore.</span>
          </h2>

          <p>
            A growing toolkit spanning core programming languages, modern web
            development, relational databases, and artificial intelligence.
          </p>
        </div>

        <div className="skills-grid skills-bento-grid">
          {skillCategories.map((category) => (
            <article
              className={`skills-category ${category.slotClass}`}
              key={category.title}
            >
              <div className="skills-category-header">
                <div className="skills-category-icon" aria-hidden="true">
                  {category.categoryIcon}
                </div>

                <div className="skills-category-meta">
                  <span className="skills-index-tag">{category.index}</span>
                  <h3>{category.title}</h3>
                  <p>{category.subtitle}</p>
                </div>
              </div>

              <div className="skills-items">
                {category.items.map((skill) => (
                  <div className="skill-pill" key={skill.name}>
                    <div className="skill-pill-icon" aria-hidden="true">
                      {skill.icon}
                    </div>

                    <div className="skill-pill-text">
                      <span className="skill-pill-name">{skill.name}</span>
                      <span className="skill-pill-tag">{skill.tag}</span>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
