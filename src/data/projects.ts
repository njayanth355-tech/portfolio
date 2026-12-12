export type ProjectCategory = "AI/ML" | "Web Development" | "Full Stack";
export type ProjectStatus = "Completed" | "In Progress" | "Planned";

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: ProjectCategory;
  status: ProjectStatus;
  description: string;
  technologies: string[];
  imageUrl?: string;
  imageAlt: string;
  imageFilename: string;
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

export const GITHUB_USERNAME = "njayanth355-tech";
export const GITHUB_PROFILE_URL = "https://github.com/njayanth355-tech";

// TODO: Replace with your exact LinkedIn profile URL and email address
export const LINKEDIN_PROFILE_URL = "";
export const CONTACT_EMAIL = "";

export const projects: ProjectItem[] = [
  {
    id: "sentinel-ai",
    index: "01",
    title: "SENTINEL AI",
    category: "AI/ML",
    status: "Completed",
    description:
      "A Python and Flask network security monitoring prototype featuring an analyst dashboard, host counter monitoring, baseline-driven anomaly detection, and SQLite event storage.",
    technologies: ["Python", "Flask", "SQLite", "JavaScript"],
    // TODO: Set to "/images/projects/sentinel-ai.png" once screenshot is added
    imageUrl: "",
    imageAlt: "SENTINEL AI application interface screenshot",
    imageFilename: "sentinel-ai.png",
    githubUrl: "https://github.com/njayanth355-tech/SENTINEL-AI",
    liveUrl: "https://sentinel-ai-prj9.onrender.com",
    featured: true,
  },
  {
    id: "canteen-food-management",
    index: "02",
    title: "Canteen Food Management System",
    category: "Full Stack",
    status: "Completed",
    description:
      "A full-stack campus canteen web application with a React and TypeScript interface, Python Flask REST API, SQLite persistence, and role-based customer, staff, and admin portals.",
    technologies: ["React", "TypeScript", "Python", "Flask", "SQLite"],
    // TODO: Set to "/images/projects/canteen-food-management-system.png" once screenshot is added
    imageUrl: "",
    imageAlt: "Canteen Food Management System application screenshot",
    imageFilename: "canteen-food-management-system.png",
    githubUrl: "https://github.com/njayanth355-tech/Canteen-Food-Management.",
    featured: true,
  },
  {
    id: "personal-portfolio",
    index: "03",
    title: "Personal Portfolio",
    category: "Web Development",
    status: "In Progress",
    description:
      "A dark-navy, electric-blue developer portfolio featuring an interactive workspace hero, live GitHub activity integration, GSAP scroll animations, and responsive React architecture.",
    technologies: ["React", "TypeScript", "GSAP", "CSS"],
    // TODO: Set to "/images/projects/personal-portfolio.png" once screenshot is added
    imageUrl: "",
    imageAlt: "Personal Portfolio website screenshot",
    imageFilename: "personal-portfolio.png",
  },
  {
    id: "academic-ledger",
    index: "04",
    title: "Academic Ledger",
    category: "Full Stack",
    status: "In Progress",
    description:
      "A structured academic record and ledger platform designed to organize student coursework, semester progress, and institutional records with reliable database querying.",
    technologies: ["React", "JavaScript", "Python", "MySQL"],
    // TODO: Set to "/images/projects/academic-ledger.png" once screenshot is added
    imageUrl: "",
    imageAlt: "Academic Ledger application screenshot",
    imageFilename: "academic-ledger.png",
  },
  {
    id: "karnataka-bus-pass",
    index: "05",
    title: "Karnataka Student Bus Pass Management System",
    category: "Web Development",
    status: "Planned",
    description:
      "A planned civic transit portal aimed at simplifying student bus pass applications, document verification, and pass renewals across Karnataka.",
    technologies: ["HTML", "CSS", "JavaScript", "Java", "MySQL"],
    // TODO: Set to "/images/projects/karnataka-student-bus-pass-management-system.png" once screenshot is added
    imageUrl: "",
    imageAlt: "Karnataka Student Bus Pass Management System screenshot",
    imageFilename: "karnataka-student-bus-pass-management-system.png",
  },
  {
    id: "samartha-ai",
    index: "06",
    title: "SAMARTHA AI",
    category: "AI/ML",
    status: "Planned",
    description:
      "A planned AI assistant initiative focused on intelligent automation, natural-language workflows, and practical decision support for everyday engineering tasks.",
    technologies: ["Python", "AI/ML", "React"],
    // TODO: Set to "/images/projects/samartha-ai.png" once screenshot is added
    imageUrl: "",
    imageAlt: "SAMARTHA AI application screenshot",
    imageFilename: "samartha-ai.png",
  },
];
