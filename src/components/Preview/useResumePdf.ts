import type { Locale, ResumeDocument } from "../../utils/types";
import { useEffect, useMemo, useRef, useState } from "react";
import { useCertifications } from "../../store/certificationStore";
import {
  useFont,
  useResumeLanguage,
  useSections,
  useTemplate,
} from "../../store/customizationStore";
import { useEducation } from "../../store/educationStore";
import { useHobbies } from "../../store/hobbyStore";
import { useLanguages } from "../../store/languageStore";
import { usePersonalStore } from "../../store/personalStore";
import { useProjects } from "../../store/projectStore";
import { useLocale } from "../../store/settingStore";
import { useSkills } from "../../store/skillStore";
import { useWorks } from "../../store/workStore";
import { registerFonts } from "../../utils/registerFonts";
import { resolveLanguage } from "../../utils/resumeDocument";
import { renderResume } from "../../utils/resumePdf";

registerFonts();

const TYPING_PAUSE = 400;

function useOpenResume(): ResumeDocument {
  const personalInfo = usePersonalStore();
  const works = useWorks();
  const skills = useSkills();
  const languages = useLanguages();
  const education = useEducation();
  const certifications = useCertifications();
  const projects = useProjects();
  const hobbies = useHobbies();
  const template = useTemplate();
  const font = useFont();
  const sections = useSections();
  const language = useResumeLanguage();

  return useMemo(
    () => ({
      personalInfo,
      works,
      skills,
      languages,
      education,
      certifications,
      projects,
      hobbies,
      template,
      font,
      sections,
      language,
    }),
    [
      personalInfo,
      works,
      skills,
      languages,
      education,
      certifications,
      projects,
      hobbies,
      template,
      font,
      sections,
      language,
    ],
  );
}

export function useResumePdf() {
  const resume = useOpenResume();
  const appLocale = useLocale();
  const language: Locale = resolveLanguage(resume.language, appLocale);
  const [blob, setBlob] = useState<Blob | null>(null);
  const [failed, setFailed] = useState(false);
  const rendered = useRef(false);

  useEffect(() => {
    let stale = false;

    const timer = setTimeout(
      async () => {
        try {
          const next = await renderResume(resume, language);
          if (stale) return;
          rendered.current = true;
          setBlob(next);
          setFailed(false);
        } catch (error) {
          console.error("Error generating PDF:", error);
          if (!stale) setFailed(true);
        }
      },
      rendered.current ? TYPING_PAUSE : 0,
    );

    return () => {
      stale = true;
      clearTimeout(timer);
    };
  }, [resume, language]);

  return { resume, language, blob, failed };
}
