import type { Locale, SectionId } from "../utils/types";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { SECTIONS } from "../utils/customization";

interface useCustomizationState {
  template: string;
  font: string;
  sections: SectionId[];
  language: Locale | null;
  setTemplate: (template: string) => void;
  setFont: (font: string) => void;
  setLanguage: (language: Locale | null) => void;
  moveSection: (id: SectionId, position: number) => void;
}

export const useCustomizationStore = create<useCustomizationState>()(
  persist(
    (set) => ({
      template: "Standard",
      font: "Roboto",
      sections: SECTIONS,
      language: null,
      setTemplate: (template) => set({ template }),
      setFont: (font) => set({ font }),
      setLanguage: (language) => set({ language }),
      moveSection: (id, position) =>
        set((state) => {
          const sections = state.sections.filter((section) => section !== id);
          sections.splice(position, 0, id);
          return { sections };
        }),
    }),
    {
      name: "customization-storage",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

export const useTemplate = () =>
  useCustomizationStore((state) => state.template);
export const useFont = () => useCustomizationStore((state) => state.font);
export const useSections = () =>
  useCustomizationStore((state) => state.sections);
export const useResumeLanguage = () =>
  useCustomizationStore((state) => state.language);

export const useCustomizationActions = () => ({
  setFont: useCustomizationStore((state) => state.setFont),
  setTemplate: useCustomizationStore((state) => state.setTemplate),
  setLanguage: useCustomizationStore((state) => state.setLanguage),
  moveSection: useCustomizationStore((state) => state.moveSection),
});
