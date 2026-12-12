import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { certifications, achievements } from "../data/achievements";
import CertificationCard from "./CertificationCard";
import AchievementCard from "./AchievementCard";

gsap.registerPlugin(ScrollTrigger);

export default function CertificationsAchievements() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".achievements-heading", {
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

      gsap.from(".cert-card", {
        y: 35,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".cert-grid",
          start: "top 84%",
          once: true,
        },
      });

      gsap.from(".achievement-card", {
        y: 35,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".achievements-grid",
          start: "top 84%",
          once: true,
        },
      });
    }, sectionRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, []);

  return (
    <section className="achievements-section" ref={sectionRef}>
      <div className="achievements-container">
        <div className="achievements-heading">
          <span className="section-label">
            08 — CERTIFICATIONS &amp; ACHIEVEMENTS
          </span>

          <h2>
            Learning. Building. <span>Growing.</span>
          </h2>

          <p>
            A structured space for verified certifications alongside academic,
            technical, hackathon, and project milestones.
          </p>
        </div>

        <div className="achievements-group">
          <div className="group-header">
            <span className="section-label">CERTIFICATIONS</span>
            <h3>Verified Courses &amp; Credentials</h3>
          </div>

          <div className="cert-grid">
            {certifications.map((cert) => (
              <CertificationCard key={cert.id} item={cert} />
            ))}
          </div>
        </div>

        <div className="achievements-group">
          <div className="group-header">
            <span className="section-label">ACHIEVEMENTS &amp; MILESTONES</span>
            <h3>Academic, Technical, Hackathons &amp; Builds</h3>
          </div>

          <div className="achievements-grid">
            {achievements.map((item) => (
              <AchievementCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
