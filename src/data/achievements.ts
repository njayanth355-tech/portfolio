export interface CertificationItem {
  id: string;
  title: string;
  organization: string;
  completionDate: string;
  credentialId?: string;
  verificationUrl?: string;
  isPlaceholder?: boolean;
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
  isPlaceholder?: boolean;
}

// TODO: Replace placeholder certifications with your verified certificates
export const certifications: CertificationItem[] = [
  {
    id: "cert-placeholder-1",
    title: "Certification Title Placeholder",
    organization: "Issuing Organization (Pending)",
    completionDate: "Completion Date Pending",
    credentialId: "Credential ID (Optional)",
    isPlaceholder: true,
  },
  {
    id: "cert-placeholder-2",
    title: "Technical Course Certificate Placeholder",
    organization: "Issuing Organization (Pending)",
    completionDate: "Completion Date Pending",
    credentialId: "Credential ID (Optional)",
    isPlaceholder: true,
  },
  {
    id: "cert-placeholder-3",
    title: "AI / Full-Stack Certificate Placeholder",
    organization: "Issuing Organization (Pending)",
    completionDate: "Completion Date Pending",
    isPlaceholder: true,
  },
];

// TODO: Update or add verified awards, hackathon results, and milestones below
export const achievements: AchievementItem[] = [
  {
    id: "academic-ssit",
    category: "Academic",
    title: "Undergraduate Engineering Studies — ISE",
    description:
      "Pursuing undergraduate studies in Information Science and Engineering at Sri Siddhartha Institute of Technology (SSIT) under Sri Siddhartha Academy of Higher Education.",
    meta: "Sri Siddhartha Institute of Technology (SSIT)",
  },
  {
    id: "technical-stack",
    category: "Technical",
    title: "Multi-Domain Engineering Stack",
    description:
      "Actively building technical proficiency across C, Java, Python, JavaScript, React, Node.js, MySQL, Git/GitHub, and AI/ML fundamentals.",
    meta: "Core & Web Engineering",
  },
  {
    id: "hackathon-placeholder",
    category: "Hackathons",
    title: "Hackathon Participation Placeholder",
    description:
      "Space reserved for verified hackathon participation, team builds, and outcomes once provided.",
    meta: "Placeholder — Add Hackathon Details",
    isPlaceholder: true,
  },
  {
    id: "milestone-sentinel-ai",
    category: "Project Milestones",
    title: "SENTINEL AI Live Deployment",
    description:
      "Built and deployed SENTINEL AI to production with source code hosted publicly on GitHub.",
    meta: "Live Production Build",
    linkUrl: "https://sentinel-ai-prj9.onrender.com",
    linkLabel: "View Live Build",
  },
];
