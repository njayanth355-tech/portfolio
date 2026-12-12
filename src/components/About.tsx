import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  GraduationCap,
  BrainCircuit,
  Code2,
  Rocket,
  ArrowUpRight,
} from "lucide-react";
import ProfileCard from "./ProfileCard";

gsap.registerPlugin(ScrollTrigger);

const interests = [
  {
    icon: <BrainCircuit size={23} />,
    title: "Artificial Intelligence",
    description: "Exploring intelligent systems and machine learning.",
  },
  {
    icon: <Code2 size={23} />,
    title: "Full-Stack Development",
    description: "Building modern and interactive digital experiences.",
  },
  {
    icon: <Rocket size={23} />,
    title: "Innovation",
    description: "Turning creative ideas into practical solutions.",
  },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".about-heading", {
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

      gsap.from(".profile-card", {
        y: 38,
        opacity: 0,
        duration: 0.85,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".profile-card",
          start: "top 84%",
          once: true,
        },
      });

      gsap.from(".about-card", {
        y: 42,
        opacity: 0,
        duration: 0.8,
        stagger: 0.16,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".about-cards",
          start: "top 82%",
          once: true,
        },
      });

      gsap.from(".about-interest", {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".about-interests",
          start: "top 85%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="about-section" id="about" ref={sectionRef}>
      <div className="about-container">

        <div className="about-heading">
          <span className="section-label">01 — ABOUT ME</span>

          <h2>
            Beyond the code,
            <br />
            <span>there's a vision.</span>
          </h2>

          <p>
            I'm Jayanth N, an Information Science and Engineering
            student passionate about technology, innovation and
            building meaningful digital experiences.
          </p>
        </div>

        <ProfileCard />

        <div className="about-cards">

          <div className="about-card education-card">
            <div className="about-card-icon" aria-hidden="true">
              <GraduationCap size={25} />
            </div>

            <span className="card-label">EDUCATION</span>

            <h3>
              Sri Siddhartha Institute of Technology
            </h3>

            <p>Information Science & Engineering</p>

            <div className="card-footer">
              <span>UNDERGRADUATE</span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </div>
          </div>

          <div className="about-card journey-card">
            <div className="about-card-icon" aria-hidden="true">
              <Rocket size={25} />
            </div>

            <span className="card-label">MY JOURNEY</span>

            <h3>Learn. Build. Innovate.</h3>

            <p>
              Continuously exploring technologies and developing
              projects that solve real-world problems.
            </p>

            <div className="card-footer">
              <span>ALWAYS EVOLVING</span>
              <ArrowUpRight size={18} aria-hidden="true" />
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
                <div className="interest-icon" aria-hidden="true">{item.icon}</div>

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