import type { Locale, SectionId } from "./types";

export const TEMPLATES = [
  { name: "Standard" },
  { name: "Minimal" },
  { name: "Margin" },
  { name: "Banner" },
];

export const FONTS = [
  { name: "Roboto" },
  { name: "Inter" },
  { name: "PT Serif" },
  { name: "Arimo" },
];

export const SECTIONS: SectionId[] = [
  "works",
  "skills",
  "languages",
  "education",
  "certifications",
  "projects",
  "hobbies",
];

export const SECTION_LABELS = {
  works: "workExperience",
  skills: "skills",
  languages: "languages",
  education: "education",
  certifications: "certifications",
  projects: "projects",
  hobbies: "hobbies",
} as const satisfies Record<SectionId, string>;

export const LOCALES: Locale[] = ["en", "pt"];
