export type CertificateCategory = "Courses" | "Workshops" | "Hackathons";

export interface CertificationItem {
  id: string;
  title: string;
  organization: string;
  completionDate: string;
  category: CertificateCategory;
  badgeText: string;
  description: string;
  imageUrl: string;
  imageCandidates: string[];
  imageFilename: string;
  imageAlt: string;
}

export type AchievementCategory =
  | "Academic"
  | "Technical"
  | "Hackathons"
  | "Project Milestones";

export interface AchievementItem {
  id: string;
  category: AchievementCategory;
  title: string;
  description: string;
  meta: string;
  linkUrl?: string;
  linkLabel?: string;
}

export const certifications: CertificationItem[] = [
  {
    id: "cert-os-scaler",
    title: "Operating System Fundamentals",
    organization: "Scaler Topics",
    completionDate: "25 November 2026",
    category: "Courses",
    badgeText: "Course Certificate",
    description:
      "Completed structured study of operating system architecture, process scheduling, memory management, and concurrency basics.",
    imageUrl: "/images/certificates/operating-systems-certificate.jpeg",
    imageCandidates: [
      "/images/certificates/operating-systems-certificate.jpeg",
    ],
    imageFilename: "operating-systems-certificate.jpeg",
    imageAlt:
      "Operating System Fundamentals certificate from Scaler Topics",
  },
  {
    id: "cert-web-dev-ssit",
    title: "Web Development Workshop",
    organization: "SSIT — Department of ISE",
    completionDate: "25–26 September 2026",
    category: "Workshops",
    badgeText: "Workshop Certificate",
    description:
      "Participated in the two-day hands-on Web Development Workshop organized by the Department of Information Science & Engineering at SSIT.",
    imageUrl: "/images/certificates/web-development-workshop.jpeg",
    imageCandidates: ["/images/certificates/web-development-workshop.jpeg"],
    imageFilename: "web-development-workshop.jpeg",
    imageAlt:
      "Web Development Workshop certificate from SSIT Department of ISE",
  },
  {
    id: "cert-sih-2026",
    title: "Smart India Hackathon 2026",
    organization: "SSIT / SSAHE",
    completionDate: "30 October 2026",
    category: "Hackathons",
    badgeText: "Internal Hackathon Participation",
    description:
      "Participated in the Internal Hackathon round for Smart India Hackathon 2026 hosted by SSIT / SSAHE.",
    imageUrl: "/images/certificates/smart-india-hackathon-2026.jpeg",
    imageCandidates: ["/images/certificates/smart-india-hackathon-2026.jpeg"],
    imageFilename: "smart-india-hackathon-2026.jpeg",
    imageAlt:
      "Smart India Hackathon 2026 Internal Hackathon Participation certificate from SSIT / SSAHE",
  },
];

export const achievements: AchievementItem[] = [
  {
    id: "academic-ssit",
    category: "Academic",
    title: "B.E. in Information Science & Engineering (2nd Year)",
    description:
      "Pursuing undergraduate engineering studies at Sri Siddhartha Institute of Technology (SSIT) under Sri Siddhartha Academy of Higher Education.",
    meta: "SSIT · 2025–Present",
  },
  {
    id: "hackathon-sih-internal",
    category: "Hackathons",
    title: "Smart India Hackathon 2026 — Internal Hackathon Participation",
    description:
      "Collaborated in the SSIT / SSAHE internal selection hackathon, pitching and prototyping solutions under time constraints.",
    meta: "30 October 2026 · SSIT / SSAHE",
  },
  {
    id: "milestone-annaraksha",
    category: "Project Milestones",
    title: "ANNARAKSHA Completed Build",
    description:
      "Completed the ANNARAKSHA food rescue and donation platform; repository visibility on GitHub is currently private.",
    meta: "Completed Project · Private Repo",
    linkUrl: "https://github.com/njayanth355-tech/annaraksha",
    linkLabel: "Repository (Private)",
  },
  {
    id: "milestone-sentinel-ai",
    category: "Project Milestones",
    title: "SENTINEL AI Live Deployment",
    description:
      "Built and deployed the SENTINEL AI Flask security monitoring prototype on Render (protected with HTTP Basic Auth) alongside public GitHub source code.",
    meta: "Live Auth-Gated Build",
    linkUrl: "https://sentinel-ai-prj9.onrender.com",
    linkLabel: "View Live Build",
  },
];
