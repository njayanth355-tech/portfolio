import { useRef } from "react";
import { gsap } from "gsap";
import {
  GraduationCap,
  BrainCircuit,
  Code2,
  Rocket,
  ArrowUpRight,
} from "lucide-react";
import ProfileCard from "./ProfileCard";
import { useScrollReveal } from "../animations/useScrollReveal";

const interests = [
  {
    icon: <BrainCircuit size={22} />,
    title: "Artificial Intelligence",
    description: "Exploring intelligent systems and machine learning.",
  },
  {
    icon: <Code2 size={22} />,
    title: "Full-Stack Development",
    description: "Building modern and interactive digital experiences.",
  },
  {
    icon: <Rocket size={22} />,
    title: "Innovation",
    description: "Turning creative ideas into practical solutions.",
  },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useScrollReveal(sectionRef, (sectionEl) => {
    gsap.from(".about-heading", {
      y: 26,
      duration: 0.75,
      ease: "power3.out",
      clearProps: "transform",
      scrollTrigger: {
        trigger: sectionEl,
        start: "top 90%",
        once: true,
      },
    });

    gsap.from(".profile-card", {
      y: 24,
      duration: 0.75,
      ease: "power3.out",
      clearProps: "transform",
      scrollTrigger: {
        trigger: ".profile-card",
        start: "top 92%",
        once: true,
      },
    });

    gsap.from(".about-card", {
      y: 24,
      duration: 0.65,
      stagger: 0.1,
      ease: "power3.out",
      clearProps: "transform",
      scrollTrigger: {
        trigger: ".about-cards",
        start: "top 92%",
        once: true,
      },
    });

    gsap.from(".about-interest", {
      y: 20,
      duration: 0.6,
      stagger: 0.08,
      ease: "power3.out",
      clearProps: "transform",
      scrollTrigger: {
        trigger: ".about-interests",
        start: "top 92%",
        once: true,
      },
    });
  });

  return (
    <section className="about-section" id="about" ref={sectionRef}>
      <div className="about-container">
        <div className="about-editorial-header">
          <div className="about-heading">
            <span className="section-label">01 — ABOUT ME</span>

            <h2>
              Beyond the code,
              <br />
              <span>there's a vision.</span>
            </h2>
          </div>

          <p className="about-lead-copy">
            I'm Jayanth N, a 2nd-year Information Science and Engineering
            undergraduate at Sri Siddhartha Institute of Technology (SSIT)
            passionate about technology, innovation, and building practical
            digital experiences.
          </p>
        </div>

        <ProfileCard />

        <div className="about-cards">
          <div className="about-card education-card">
            <div className="about-card-icon" aria-hidden="true">
              <GraduationCap size={24} />
            </div>

            <span className="card-label">EDUCATION</span>

            <h3>Sri Siddhartha Institute of Technology</h3>

            <p>Information Science &amp; Engineering · 2nd Year</p>

            <div className="card-footer">
              <span>UNDERGRADUATE · SSIT</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </div>
          </div>

          <div className="about-card journey-card">
            <div className="about-card-icon" aria-hidden="true">
              <Rocket size={24} />
            </div>

            <span className="card-label">MY JOURNEY</span>

            <h3>Learn. Build. Innovate.</h3>

            <p>
              Continuously exploring core technologies and developing real-world
              full-stack and AI/ML projects.
            </p>

            <div className="card-footer">
              <span>ALWAYS EVOLVING</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </div>
          </div>
        </div>

        <div className="about-interests">
          <div className="interest-heading">
            <span className="section-label">WHAT DRIVES ME</span>
            <h3>Areas of exploration.</h3>
          </div>

          <div className="interest-grid">
            {interests.map((item) => (
              <div className="about-interest" key={item.title}>
                <div className="interest-icon" aria-hidden="true">
                  {item.icon}
                </div>

                <h4>{item.title}</h4>

                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
