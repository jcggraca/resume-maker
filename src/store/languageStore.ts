import type { Language } from "../utils/types";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { removeOrdered, updateOrdered } from "../utils/order";

interface useLanguageState {
  languages: Language[];
  addLanguage: () => void;
  updateLanguage: (data: Partial<Language>) => void;
  removeLanguage: (id: string) => void;
}

export const useLanguageStore = create(
  persist<useLanguageState>(
    (set) => ({
      languages: [],
      addLanguage: () =>
        set((state) => ({
          languages: [
            ...state.languages,
            {
              id: crypto.randomUUID(),
              name: "",
              level: "",
              order:
                state.languages.length > 0
                  ? Math.max(...state.languages.map((p) => p.order)) + 1
                  : 0,
            },
          ],
        })),
      updateLanguage: (data) =>
        set((state) => ({
          languages: updateOrdered(state.languages, data),
        })),
      removeLanguage: (id) =>
        set((state) => ({
          languages: removeOrdered(state.languages, id),
        })),
    }),
    {
      name: "language-storage",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

export const useLanguages = () => useLanguageStore((state) => state.languages);

export const useLanguageActions = () => ({
  addLanguage: useLanguageStore((state) => state.addLanguage),
  updateLanguage: useLanguageStore((state) => state.updateLanguage),
  removeLanguage: useLanguageStore((state) => state.removeLanguage),
});
