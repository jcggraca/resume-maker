import type { Locale, ResumeDocument } from "./types";
import { pdf } from "@react-pdf/renderer";
import Banner from "../components/Theme/Banner/Banner";
import Margin from "../components/Theme/Margin/Margin";
import Minimal from "../components/Theme/Minimal/Minimal";
import Standard from "../components/Theme/Standard/Standard";
import { locales } from "../i18n/locales";

const templates: Record<string, typeof Standard> = {
  Standard,
  Minimal,
  Margin,
  Banner,
};

export function createResumeElement(
  { template, ...resume }: ResumeDocument,
  language: Locale,
) {
  const text = locales[language];
  const Template = templates[template] ?? Standard;

  return (
    <Template
      {...resume}
      language={language}
      translations={{
        skills: text.skills,
        experience: text.workExperience,
        languages: text.languages,
        education: text.education,
        certifications: text.certifications,
        summary: text.summary,
        present: text.present,
        hobbies: text.hobbies,
        projects: text.projects,
      }}
    />
  );
}

export const renderResume = (
  resume: ResumeDocument,
  language: Locale,
): Promise<Blob> => pdf(createResumeElement(resume, language)).toBlob();
