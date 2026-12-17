/**
 * ✏️  EDIT ONLY THIS FILE.
 * Everything on the site (text, SEO tags, sitemap) is generated from this object.
 * Tip: paste your resume into Claude with the prompt in CLAUDE_PROMPT.md and
 * it will rewrite this file for you.
 */

export type Link = { label: string; href: string };

export type Project = {
  title: string;
  description: string;
  tech: string[];
  /** Live demo URL (optional) */
  live?: string;
  /** Source code URL (optional) */
  repo?: string;
};

export type Experience = {
  role: string;
  company: string;
  period: string; // e.g. "2023 – Present"
  points: string[];
};

export type Profile = {
  name: string;
  /** Short initials shown in the avatar circle, e.g. "YN" */
  initials: string;
  title: string;
  location: string;
  /** One line under your name — what you do + for whom */
  tagline: string;
  about: string[];
  email: string;
  /** Final deployed URL, e.g. https://yourname.vercel.app (used for SEO + sitemap) */
  siteUrl: string;
  /** Optional: a link to your resume PDF (put the file in /public and use "/resume.pdf") */
  resumeUrl?: string;
  socials: Link[];
  skills: { group: string; items: string[] }[];
  projects: Project[];
  experience: Experience[];
  /** Set false to hide the small "Template by Dev Jugaad" credit */
  showCredit: boolean;
};

export const profile: Profile = {
  name: "Your Name",
  initials: "YN",
  title: "Full Stack Developer",
  location: "India",
  tagline: "I build fast, accessible websites and web apps for startups and businesses.",
  about: [
    "I'm a developer who enjoys turning ideas into clean, fast and useful products.",
    "I work mostly with React, Next.js and Node.js, and I care about performance, accessibility and good UX.",
  ],
  email: "you@example.com",
  siteUrl: "https://yourname.vercel.app",
  resumeUrl: undefined,
  socials: [
    { label: "GitHub", href: "https://github.com/your-username" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/your-username" },
  ],
  skills: [
    { group: "Frontend", items: ["React", "Next.js", "TypeScript", "HTML", "CSS"] },
    { group: "Backend", items: ["Node.js", "Express", "REST APIs"] },
    { group: "Tools", items: ["Git", "GitHub", "Vercel", "Figma"] },
  ],
  projects: [
    {
      title: "Project One",
      description: "What it does, who it is for, and one result (e.g. 'loads in under 1s').",
      tech: ["Next.js", "TypeScript"],
      live: "https://example.com",
      repo: "https://github.com/your-username/project-one",
    },
    {
      title: "Project Two",
      description: "Short, specific description. Recruiters skim — keep it to 1–2 lines.",
      tech: ["React", "Node.js"],
      repo: "https://github.com/your-username/project-two",
    },
    {
      title: "Project Three",
      description: "Another project you are proud of.",
      tech: ["Shopify", "Liquid"],
      live: "https://example.com",
    },
  ],
  experience: [
    {
      role: "Web Developer",
      company: "Company Name",
      period: "2023 – Present",
      points: ["Built and shipped X feature used by Y users.", "Improved page speed score from 60 to 95."],
    },
  ],
  showCredit: true,
};
