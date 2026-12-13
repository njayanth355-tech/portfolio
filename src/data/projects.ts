export type ProjectCategory =
  | "AI/ML"
  | "Web Development"
  | "Full Stack"
  | "Full-Stack Development";
export type ProjectStatus = "Completed" | "In Progress" | "Planned";

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: ProjectCategory;
  status: ProjectStatus;
  description: string;
  highlights?: string[];
  technologies: string[];
  imageUrl?: string;
  imageAlt: string;
  imageFilename: string;
  githubUrl?: string;
  repoNote?: string;
  liveUrl?: string;
  liveNote?: string;
  featured?: boolean;
  spotlight?: boolean;
}

export const GITHUB_USERNAME = "njayanth355-tech";
export const GITHUB_PROFILE_URL = "https://github.com/njayanth355-tech";

export const LINKEDIN_PROFILE_URL =
  "https://www.linkedin.com/in/jayanth-n-28b2b63b0";
export const CONTACT_EMAIL = "njayanth355@gmail.com";

export const projects: ProjectItem[] = [
  {
    id: "annaraksha",
    index: "01",
    title: "ANNARAKSHA",
    category: "Full-Stack Development",
    status: "Completed",
    description:
      "A food rescue and donation management platform that connects food donors with verified NGOs to reduce food waste and improve food distribution.",
    highlights: [
      "Food donation management, donation tracking & real-time notifications",
      "Donor, NGO & Admin verification dashboards with secure role-based access",
      "Live food rescue map with Leaflet Maps & impact analytics via Chart.js",
    ],
    technologies: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "SQLite-style JSON storage",
      "Leaflet Maps",
      "Chart.js",
    ],
    imageUrl: "/images/projects/annaraksha.png",
    imageAlt:
      "ANNARAKSHA food rescue and donation management platform homepage screenshot",
    imageFilename: "annaraksha.png",
    githubUrl: "https://github.com/njayanth355-tech/annaraksha",
    repoNote: "GitHub repository visibility is currently private (returns 404 publicly).",
    featured: true,
    spotlight: true,
  },
  {
    id: "sentinel-ai",
    index: "02",
    title: "SENTINEL AI",
    category: "AI/ML",
    status: "Completed",
    description:
      "A Flask-based network security monitoring prototype combining an analyst dashboard, security alerts, traffic analysis, live host OS counters via psutil, baseline-driven anomaly detection, and SQLite event storage with CSV reports.",
    highlights: [
      "Live host monitoring panel separated clearly from simulated demo telemetry",
      "Rolling baseline anomaly detection, alert review workflow, and SQLite persistence",
    ],
    technologies: ["Python", "Flask", "SQLite", "JavaScript", "psutil"],
    imageUrl: "/images/projects/sentinel-ai.png",
    imageAlt: "SENTINEL AI Security Overview dashboard screenshot",
    imageFilename: "sentinel-ai.png",
    githubUrl: "https://github.com/njayanth355-tech/SENTINEL-AI",
    liveUrl: "https://sentinel-ai-prj9.onrender.com",
    liveNote: "Render deployment enforces HTTP Basic Auth (401 without credentials).",
    featured: true,
  },
  {
    id: "canteen-food-management",
    index: "03",
    title: "Canteen Food Management System",
    category: "Full Stack",
    status: "Completed",
    description:
      "A full-stack campus canteen web application featuring role-based Admin, Staff, and Customer portals with live menu browsing, cart checkout, order status tracking, inventory management, billing, and sales reports.",
    highlights: [
      "React, TypeScript, and Tailwind CSS frontend backed by a Python Flask REST API",
      "Transactional SQLite order placement, stock tracking, and scrypt bearer-token auth",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Python",
      "Flask",
      "SQLite",
    ],
    imageUrl: "/images/projects/canteen-food-management-system.png",
    imageAlt: "Campus Canteen Food Management System customer dashboard screenshot",
    imageFilename: "canteen-food-management-system.png",
    githubUrl: "https://github.com/njayanth355-tech/Canteen-Food-Management.",
    featured: true,
  },
  {
    id: "samartha-ai",
    index: "04",
    title: "SAMARTHA AI",
    category: "AI/ML",
    status: "Planned",
    description:
      "SAMARTHA — an AI Skill Gap & Learning Platform concept focused on analyzing learner skill inputs, identifying technical gaps, and recommending structured, guided progression paths through an accessible web interface.",
    highlights: [
      "Structured workflow around user skill inputs and guided topic progression",
      "Currently in planning stage (no public repository or deployment yet)",
    ],
    technologies: ["Python", "AI/ML", "React"],
    imageUrl: "",
    imageAlt: "SAMARTHA AI platform preview",
    imageFilename: "samartha-ai.png",
  },
  {
    id: "personal-portfolio",
    index: "05",
    title: "Personal Portfolio",
    category: "Web Development",
    status: "In Progress",
    description:
      "A dark-navy, electric-blue developer portfolio featuring an interactive 3D developer workspace hero, live GitHub REST API integration, animated education and learning timelines, certificate gallery, and Formspree contact workflow.",
    technologies: ["React", "TypeScript", "Vite", "GSAP", "CSS"],
    imageUrl: "/images/projects/personal-portfolio.png",
    imageAlt: "Jayanth N Developer Portfolio hero interface screenshot",
    imageFilename: "personal-portfolio.png",
    githubUrl: "https://github.com/njayanth355-tech/portfolio",
  },
  {
    id: "academic-ledger",
    index: "06",
    title: "Academic Ledger",
    category: "Full Stack",
    status: "In Progress",
    description:
      "A structured academic record and ledger platform designed to organize student coursework, semester progress, and institutional records with reliable database querying.",
    technologies: ["React", "JavaScript", "Python", "MySQL"],
    imageUrl: "",
    imageAlt: "Academic Ledger application preview",
    imageFilename: "academic-ledger.png",
  },
  {
    id: "karnataka-bus-pass",
    index: "07",
    title: "Karnataka Student Bus Pass Management System",
    category: "Web Development",
    status: "Planned",
    description:
      "A civic transit portal concept aimed at simplifying student bus pass applications, district and college selection, document verification, and renewals across Karnataka.",
    technologies: ["HTML", "CSS", "JavaScript", "Java", "MySQL"],
    imageUrl: "",
    imageAlt: "Karnataka Student Bus Pass Management System preview",
    imageFilename: "karnataka-student-bus-pass-management-system.png",
  },
];
