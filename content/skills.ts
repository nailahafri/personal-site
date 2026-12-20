import {
  siCplusplus,
  siGin,
  siGit,
  siGithub,
  siGo,
  siHtml5,
  siJavascript,
  siLaravel,
  siNextdotjs,
  siPhp,
  siPostgresql,
  siPrisma,
  siReact,
  siTailwindcss,
  siTypescript,
} from "simple-icons";
import type { Localized } from "@/lib/i18n";

/** Either a single-colour simple-icons mark, or a full-colour file in /public/logos. */
export type Logo = { path: string; hex: string } | { src: string };
/** Without a logo, a plain icon is shown. */
export type Skill = { name: string; logo?: Logo };

export const skillGroups: { title: Localized; items: Skill[] }[] = [
  {
    title: { en: "Languages", id: "Bahasa pemrograman" },
    items: [
      { name: "PHP", logo: { ...siPhp, hex: "484C89" } },
      { name: "TypeScript", logo: siTypescript },
      { name: "Go", logo: siGo },
      { name: "Python", logo: { src: "/logos/python.svg" } },
      { name: "C++", logo: siCplusplus },
      { name: "Java", logo: { src: "/logos/java.svg" } },
      { name: "JavaScript", logo: siJavascript },
      { name: "HTML", logo: siHtml5 },
      { name: "CSS", logo: { src: "/logos/css3.svg" } },
    ],
  },
  {
    title: { en: "Frameworks & libraries", id: "Framework & library" },
    items: [
      { name: "Laravel", logo: siLaravel },
      { name: "Next.js", logo: siNextdotjs },
      { name: "React", logo: siReact },
      { name: "Tailwind CSS", logo: siTailwindcss },
      { name: "Gin", logo: siGin },
      { name: "Prisma", logo: siPrisma },
    ],
  },
  {
    title: { en: "Databases & tools", id: "Database & tools" },
    items: [
      { name: "PostgreSQL", logo: siPostgresql },
      { name: "MySQL", logo: { src: "/logos/mysql.svg" } },
      { name: "Git", logo: siGit },
      { name: "GitHub", logo: siGithub },
      { name: "Figma", logo: { src: "/logos/figma.svg" } },
      { name: "Microsoft Office" },
    ],
  },
];

export const otherSkills: Localized[] = [
  { en: "Copywriting & SEO", id: "Copywriting & SEO" },
  { en: "Time management", id: "Manajemen waktu" },
  { en: "Teamwork", id: "Kolaborasi dalam tim" },
  { en: "Attention to detail", id: "Ketelitian" },
  { en: "Critical thinking", id: "Berpikir kritis" },
];
