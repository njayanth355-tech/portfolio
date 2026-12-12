# Jayanth N. — Developer Portfolio

Personal developer portfolio for **Jayanth N.**, an Information Science and Engineering undergraduate at **Sri Siddhartha Institute of Technology (SSIT)** and aspiring software developer. Built with a dark-navy and electric-blue glassmorphic UI, smooth GSAP scroll animations, an interactive developer workspace hero, and live GitHub REST API integration.

- **GitHub Profile:** [https://github.com/njayanth355-tech](https://github.com/njayanth355-tech)
- **Deployment Status:** Configured for Vercel via `vercel.json` (no deployed portfolio URL published yet).

---

## Technologies Used

- **React 19** (`react`, `react-dom`) — Component-based UI with `React.lazy` and `Suspense` code-splitting for lower-page sections
- **TypeScript (`~5.9.3`)** — Strict static typing across components and data modules
- **Vite (`^7.2.2`)** — Fast development server and production bundler (`dist/`)
- **Custom CSS** (`src/index.css`) — Hand-crafted dark-navy theme, glassmorphism cards, CSS Grid/Flexbox responsive layouts, hover/focus micro-interactions, and `prefers-reduced-motion` support
- **GSAP (`^3.15.1`) + ScrollTrigger** — Hero entrance timeline and scroll-triggered section reveal animations
- **Lucide React (`^0.468.0`)** — Crisp vector icons across navigation, skill cards, projects, timeline, and resume sections
- **GitHub REST API** — Unauthenticated public fetches to `api.github.com` for live repository counts, followers, following, and recent public activity

---

## Portfolio Sections

1. **Initial Loader, Navigation & Hero (`#home`)**
   - Brief initial loading screen (`PageLoader.tsx`) displaying the `"JN"` emblem and `"Building digital experiences..."`, respecting `prefers-reduced-motion` and never blocking section navigation.
   - Sticky responsive navbar with active-section highlighting (`IntersectionObserver`) and a mobile/tablet drawer menu.
   - Hero introduction featuring Jayanth N.'s role, institution, CTA buttons (**View Projects**, **GitHub**, **Contact Me**), and an interactive, mouse-responsive **Developer Workspace** panel (`HeroWorkspace.tsx`) with floating tech badges.
   - Desktop-only blue glowing cursor aura (`CustomCursor.tsx`), automatically disabled on touch devices and when reduced motion is preferred.
   - Branded 404 Not Found view (`NotFound.tsx`) for unknown routes with a **Back to Home** button.

2. **`01 — ABOUT ME` (`#about`)**
   - Glassmorphic **Developer Profile Card** (`ProfileCard.tsx`) with a photo placeholder, introduction, technical interests, current learning areas, and GitHub link, followed by Education, Journey, and exploration area cards.

3. **`02 — SKILLS` (`#skills`)**
   - Categorized skill cards covering **Programming Languages** (C, Java, Python, JavaScript), **Web Technologies** (HTML, CSS, React, Node.js), **Database** (MySQL), and **Tools & Interests** (AI/ML, Git, GitHub).

4. **`03 — PROJECTS` (`#projects`)**
   - Responsive project grid (`SENTINEL AI`, `Canteen Food Management System`, `Personal Portfolio`, `Academic Ledger`, `Karnataka Student Bus Pass Management System`, and `SAMARTHA AI`) with status badges (`Completed`, `In Progress`, `Planned`), tech tags, screenshot placeholders (`Preview Coming Soon`), a **View Project** detail modal, and verified **GitHub** / **Live Demo** links where available.

5. **`04 — CONTACT` (`#contact`)**
   - Validated contact form (**Full Name**, **Email Address**, **Subject**, **Message**) with loading state and honest delivery feedback via `VITE_CONTACT_ENDPOINT` (see `.env.example`).
   - Contact cards for GitHub (`@njayanth355-tech`), LinkedIn (placeholder ready in `src/data/projects.ts`), and Email (placeholder ready in `src/data/projects.ts`).

6. **`05 — GITHUB ACTIVITY` (`#github`)**
   - Live dashboard fetching `https://api.github.com/users/njayanth355-tech` and public events, featuring animated count-up `StatCard`s, loading skeletons, and graceful error handling.

7. **`06 — MY JOURNEY` (`#journey`)**
   - Education overview card (**SSIT**, Information Science and Engineering, Undergraduate Student, Sri Siddhartha Academy of Higher Education) paired with a vertical animated learning timeline (`TimelineItem.tsx`).

8. **`07 — MY RESUME` (`#resume`)**
   - PDF preview card and responsive **Download Resume** / **View Resume** controls that automatically activate once `public/resume/Jayanth_N_Resume.pdf` is added.

9. **`08 — CERTIFICATIONS & ACHIEVEMENTS` (`#achievements`)**
   - Structured cards (`CertificationCard.tsx` and `AchievementCard.tsx`) backed by `src/data/achievements.ts`, with clearly marked placeholders for upcoming certificates and hackathons alongside verified milestones.

---

## Project Structure

```text
jayanth-portfolio-phase1/
├── public/
│   ├── images/
│   │   ├── projects/               # Place project screenshots here
│   │   └── og-preview.svg          # Social sharing preview placeholder
│   ├── models/
│   ├── resume/                     # Place Jayanth_N_Resume.pdf here
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── animations/
│   ├── components/
│   │   ├── About.tsx
│   │   ├── AchievementCard.tsx
│   │   ├── CertificationCard.tsx
│   │   ├── CertificationsAchievements.tsx
│   │   ├── Contact.tsx
│   │   ├── CustomCursor.tsx
│   │   ├── GitHubActivity.tsx
│   │   ├── HeroWorkspace.tsx
│   │   ├── Journey.tsx
│   │   ├── NotFound.tsx
│   │   ├── PageLoader.tsx
│   │   ├── ProfileCard.tsx
│   │   ├── Projects.tsx
│   │   ├── Resume.tsx
│   │   ├── Skills.tsx
│   │   ├── StatCard.tsx
│   │   └── TimelineItem.tsx
│   ├── data/
│   │   ├── achievements.ts         # Certifications & milestones data
│   │   ├── profile.ts              # Developer identity & photo path
│   │   └── projects.ts             # Projects, social & repository URLs
│   ├── pages/
│   ├── styles/
│   ├── three/
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   └── vite-env.d.ts
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vercel.json
└── vite.config.ts
```

---

## Getting Started

### Prerequisites

- **Node.js** `20.19+` or `22.12+`
- **npm**

### Installation

1. Open the project directory in your terminal (for example, the VS Code integrated terminal):
   ```bash
   cd E:\jayanth-portfolio-phase1
   ```
2. Install project dependencies:
   ```bash
   npm install
   ```

### Development Server

Start the Vite development server with hot module replacement:

```bash
npm run dev
```

Open the local URL printed in the terminal (by default `http://localhost:5173/`).

> **Windows PowerShell note:** If PowerShell blocks `npm` due to script execution policy, use `npm.cmd` (for example `npm.cmd install`, `npm.cmd run dev`, `npm.cmd run build`).

### TypeScript Check & Production Build

Run TypeScript project checks and create the optimized production bundle in `dist/`:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

---

## Customization Notes

- **Profile photo:** Place your photo inside `public/images/` and update `PROFILE_PHOTO_URL` in `src/data/profile.ts`.
- **LinkedIn & Email:** Set `LINKEDIN_PROFILE_URL` and `CONTACT_EMAIL` in `src/data/projects.ts`.
- **Contact form delivery:** Set `VITE_CONTACT_ENDPOINT` in `.env.local` (or Vercel Environment Variables) using `.env.example` as a template (for example, a Formspree endpoint URL).
- **Project screenshots:** Add screenshots matching the filenames in `src/data/projects.ts` inside `public/images/projects/`.
- **Resume PDF:** Add `public/resume/Jayanth_N_Resume.pdf` to activate the download and preview buttons automatically.
- **Certifications & Achievements:** Replace placeholder entries in `src/data/achievements.ts`.
