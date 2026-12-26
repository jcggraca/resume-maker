import type { ResumeDocument } from "../utils/types";
import type { NamedResume } from "../utils/resumeDocument";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { normalizeResume } from "../utils/resumeDocument";
import { useCertificationStore } from "./certificationStore";
import { useCustomizationStore } from "./customizationStore";
import { useEducationStore } from "./educationStore";
import { useHobbyStore } from "./hobbyStore";
import { useLanguageStore } from "./languageStore";
import { usePersonalStore } from "./personalStore";
import { useProjectStore } from "./projectStore";
import { useSkillStore } from "./skillStore";
import { useWorkStore } from "./workStore";

interface SavedResume {
  id: string;
  name: string;
  data: ResumeDocument | null;
}

interface ResumeState {
  resumes: SavedResume[];
  activeId: string;
}

export const useResumeStore = create<ResumeState>()(
  persist(
    (): ResumeState => ({
      resumes: [{ id: "default", name: "", data: null }],
      activeId: "default",
    }),
    {
      name: "resumes-storage",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

export function getOpenResume(): ResumeDocument {
  const {
    name,
    email,
    linkedin,
    phone,
    github,
    location,
    website,
    jobTitle,
    summary,
  } = usePersonalStore.getState();
  const { template, font, sections, language } =
    useCustomizationStore.getState();

  return {
    personalInfo: {
      name,
      email,
      linkedin,
      phone,
      github,
      location,
      website,
      jobTitle,
      summary,
    },
    works: useWorkStore.getState().works,
    skills: useSkillStore.getState().skills,
    languages: useLanguageStore.getState().languages,
    education: useEducationStore.getState().education,
    certifications: useCertificationStore.getState().certifications,
    projects: useProjectStore.getState().projects,
    hobbies: useHobbyStore.getState().hobbies,
    template,
    font,
    sections,
    language,
  };
}

export function setOpenResume(resume: ResumeDocument) {
  usePersonalStore.setState(resume.personalInfo);
  useWorkStore.setState({ works: resume.works });
  useSkillStore.setState({ skills: resume.skills });
  useLanguageStore.setState({ languages: resume.languages });
  useEducationStore.setState({ education: resume.education });
  useCertificationStore.setState({ certifications: resume.certifications });
  useProjectStore.setState({ projects: resume.projects });
  useHobbyStore.setState({ hobbies: resume.hobbies });
  useCustomizationStore.setState({
    template: resume.template,
    font: resume.font,
    sections: resume.sections,
    language: resume.language,
  });
}

function snapshot(): SavedResume[] {
  const { resumes, activeId } = useResumeStore.getState();
  return resumes.map((resume) =>
    resume.id === activeId ? { ...resume, data: getOpenResume() } : resume,
  );
}

function open(resumes: SavedResume[], id: string) {
  const target = resumes.find((resume) => resume.id === id);
  if (!target) return;

  const previous = useResumeStore.getState();
  const data = target.data ?? normalizeResume(null);

  try {
    useResumeStore.setState({
      activeId: id,
      resumes: resumes.map((resume) =>
        resume.id === id ? { ...resume, data: null } : resume,
      ),
    });
  } catch (error) {
    useResumeStore.setState(previous);
    throw error;
  }

  setOpenResume(data);
}

export function openResume(id: string) {
  if (id !== useResumeStore.getState().activeId) open(snapshot(), id);
}

export function addResumes(added: NamedResume[]) {
  const saved = added.map(({ name, data }) => ({
    id: crypto.randomUUID(),
    name,
    data,
  }));
  if (saved.length > 0) open([...snapshot(), ...saved], saved[0].id);
}

export const createResume = (name: string) =>
  addResumes([{ name, data: normalizeResume(null) }]);

export const duplicateResume = (name: string) =>
  addResumes([{ name, data: normalizeResume(getOpenResume()) }]);

export function renameResume(name: string) {
  useResumeStore.setState((state) => ({
    resumes: state.resumes.map((resume) =>
      resume.id === state.activeId ? { ...resume, name } : resume,
    ),
  }));
}

export function deleteResume() {
  const { activeId } = useResumeStore.getState();
  const resumes = snapshot();
  const index = resumes.findIndex((resume) => resume.id === activeId);
  const remaining = resumes.filter((resume) => resume.id !== activeId);
  if (index === -1 || remaining.length === 0) return;

  open(remaining, remaining[Math.min(index, remaining.length - 1)].id);
}

export function getAllResumes(): NamedResume[] {
  return snapshot().map(({ name, data }) => ({
    name,
    data: data ?? normalizeResume(null),
  }));
}
