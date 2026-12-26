import type { Locale, PersonalInfo, ResumeDocument, SectionId } from "./types";
import { FONTS, LOCALES, SECTIONS, TEMPLATES } from "./customization";

type Fields = Record<string, unknown>;

const isObject = (value: unknown): value is Fields =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const text = (value: unknown): string =>
  typeof value === "string" ? value : "";

function list<T>(value: unknown, read: (item: Fields) => T) {
  return (Array.isArray(value) ? value : [])
    .filter(isObject)
    .map((item, order) => ({
      ...read(item),
      id: crypto.randomUUID() as string,
      order,
    }));
}

const PERSONAL_FIELDS: (keyof PersonalInfo)[] = [
  "name",
  "email",
  "linkedin",
  "phone",
  "github",
  "location",
  "website",
  "jobTitle",
  "summary",
];

function readSections(value: unknown): SectionId[] {
  const saved = Array.isArray(value) ? value : [];
  const known = SECTIONS.filter((section) => saved.includes(section)).sort(
    (a, b) => saved.indexOf(a) - saved.indexOf(b),
  );
  return [...known, ...SECTIONS.filter((section) => !known.includes(section))];
}

export function normalizeResume(value: unknown): ResumeDocument {
  const data = isObject(value) ? value : {};
  const personal = isObject(data.personalInfo) ? data.personalInfo : {};

  return {
    personalInfo: Object.fromEntries(
      PERSONAL_FIELDS.map((field) => [field, text(personal[field])]),
    ) as unknown as PersonalInfo,
    works: list(data.works, (work) => ({
      company: text(work.company),
      role: text(work.role),
      location: text(work.location),
      startDate: text(work.startDate),
      endDate: text(work.endDate),
      currentlyWorking: work.currentlyWorking === true,
      points: list(work.points, (point) => ({
        description: text(point.description),
      })),
    })),
    skills: list(data.skills, (skill) => ({
      name: text(skill.name),
      description: text(skill.description),
    })),
    languages: list(data.languages, (language) => ({
      name: text(language.name),
      level: text(language.level),
    })),
    education: list(data.education, (item) => ({
      institution: text(item.institution),
      degree: text(item.degree),
      date: text(item.date),
    })),
    certifications: list(data.certifications, (item) => ({
      name: text(item.name),
      description: text(item.description),
      date: text(item.date),
    })),
    projects: list(data.projects, (project) => ({
      name: text(project.name),
      description: text(project.description),
      link: text(project.link),
    })),
    hobbies: text(data.hobbies),
    template:
      TEMPLATES.find(({ name }) => name === data.template)?.name ??
      TEMPLATES[0].name,
    font: FONTS.find(({ name }) => name === data.font)?.name ?? FONTS[0].name,
    sections: readSections(data.sections),
    language: LOCALES.find((locale) => locale === data.language) ?? null,
  };
}

type ResumeContent = Omit<
  ResumeDocument,
  "template" | "font" | "sections" | "language"
>;

export function isResumeEmpty(resume: ResumeContent): boolean {
  return (
    PERSONAL_FIELDS.every((field) => !resume.personalInfo[field].trim()) &&
    !resume.hobbies.trim() &&
    [
      resume.works,
      resume.skills,
      resume.languages,
      resume.education,
      resume.certifications,
      resume.projects,
    ].every((items) => items.length === 0)
  );
}

export interface NamedResume {
  name: string;
  data: ResumeDocument;
}

const BACKUP_FORMAT = "resume-maker-backup";
const BACKUP_VERSION = 1;

export function serializeBackup(resumes: NamedResume[]): string {
  return JSON.stringify(
    { format: BACKUP_FORMAT, version: BACKUP_VERSION, resumes },
    null,
    2,
  );
}

export function parseBackup(content: string): NamedResume[] {
  const backup: unknown = JSON.parse(content);

  if (
    !isObject(backup) ||
    backup.format !== BACKUP_FORMAT ||
    backup.version !== BACKUP_VERSION
  )
    throw new Error("Not a Resume Maker backup");

  const resumes = (Array.isArray(backup.resumes) ? backup.resumes : [])
    .filter(isObject)
    .filter((resume) => isObject(resume.data))
    .map((resume) => ({
      name: text(resume.name),
      data: normalizeResume(resume.data),
    }));

  if (resumes.length === 0) throw new Error("The backup has no resumes");

  return resumes;
}

export function resumeFileName(name: string): string {
  const slug = name
    .trim()
    .toLowerCase()
    .replace(/[\s/\\:*?"<>|]+/g, "-");
  return slug ? `resume-${slug}.pdf` : "resume.pdf";
}

export const resolveLanguage = (
  language: Locale | null,
  appLocale: Locale,
): Locale => language ?? appLocale;
