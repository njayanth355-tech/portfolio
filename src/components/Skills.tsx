import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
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

gsap.registerPlugin(ScrollTrigger);

interface SkillItem {
  name: string;
  tag: string;
  icon: ReactNode;
}

interface SkillCategory {
  title: string;
  subtitle: string;
  categoryIcon: ReactNode;
  items: SkillItem[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Programming Languages",
    subtitle: "Core foundations & problem solving",
    categoryIcon: <Code2 size={20} aria-hidden="true" />,
    items: [
      {
        name: "C",
        tag: "Systems & Logic",
        icon: <Terminal size={20} aria-hidden="true" />,
      },
      {
        name: "Java",
        tag: "Object-Oriented",
        icon: <Coffee size={20} aria-hidden="true" />,
      },
      {
        name: "Python",
        tag: "AI & Scripting",
        icon: <FileCode2 size={20} aria-hidden="true" />,
      },
      {
        name: "JavaScript",
        tag: "Dynamic Web",
        icon: <Braces size={20} aria-hidden="true" />,
      },
    ],
  },
  {
    title: "Web Technologies",
    subtitle: "Modern interfaces & backend services",
    categoryIcon: <Globe size={20} aria-hidden="true" />,
    items: [
      {
        name: "HTML",
        tag: "Semantic Markup",
        icon: <Code2 size={20} aria-hidden="true" />,
      },
      {
        name: "CSS",
        tag: "Responsive Design",
        icon: <Palette size={20} aria-hidden="true" />,
      },
      {
        name: "React",
        tag: "Component UI",
        icon: <Atom size={20} aria-hidden="true" />,
      },
      {
        name: "Node.js",
        tag: "Server Runtime",
        icon: <Server size={20} aria-hidden="true" />,
      },
    ],
  },
  {
    title: "Database",
    subtitle: "Structured data & querying",
    categoryIcon: <Database size={20} aria-hidden="true" />,
    items: [
      {
        name: "MySQL",
        tag: "Relational SQL",
        icon: <Database size={20} aria-hidden="true" />,
      },
    ],
  },
  {
    title: "Tools & Interests",
    subtitle: "Intelligent systems & version control",
    categoryIcon: <Wrench size={20} aria-hidden="true" />,
    items: [
      {
        name: "AI/ML",
        tag: "Intelligent Systems",
        icon: <BrainCircuit size={20} aria-hidden="true" />,
      },
      {
        name: "Git",
        tag: "Version Control",
        icon: <GitBranch size={20} aria-hidden="true" />,
      },
      {
        name: "GitHub",
        tag: "Collaboration",
        icon: <Github size={20} aria-hidden="true" />,
      },
    ],
  },
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".skills-heading", {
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

      gsap.from(".skills-category", {
        y: 45,
        opacity: 0,
        duration: 0.8,
        stagger: 0.14,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".skills-grid",
          start: "top 82%",
          once: true,
        },
      });

      gsap.from(".skill-pill", {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.04,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".skills-grid",
          start: "top 78%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="skills-section" id="skills" ref={sectionRef}>
      <div className="skills-container">
        <div className="skills-heading">
          <span className="section-label">02 — SKILLS</span>

          <h2>
            Technologies I <span>explore.</span>
          </h2>

          <p>
            A growing toolkit spanning core programming languages, modern web
            development, relational databases, and artificial intelligence.
          </p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category) => (
            <article className="skills-category" key={category.title}>
              <div className="skills-category-header">
                <div className="skills-category-icon">
                  {category.categoryIcon}
                </div>
                <div>
                  <h3>{category.title}</h3>
                  <p>{category.subtitle}</p>
                </div>
              </div>

              <div className="skills-items">
                {category.items.map((skill) => (
                  <div className="skill-pill" key={skill.name}>
                    <span className="skill-pill-icon">{skill.icon}</span>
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
