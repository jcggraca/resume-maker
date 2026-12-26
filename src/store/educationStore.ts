import type { Education } from "../utils/types";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { removeOrdered, updateOrdered } from "../utils/order";

interface useEducationState {
  education: Education[];
  addEducation: () => void;
  updateEducation: (data: Partial<Education>) => void;
  removeEducation: (id: string) => void;
}

export const useEducationStore = create(
  persist<useEducationState>(
    (set) => ({
      education: [],
      addEducation: () =>
        set((state) => ({
          education: [
            ...state.education,
            {
              id: crypto.randomUUID(),
              institution: "",
              date: "",
              degree: "",
              order:
                state.education.length > 0
                  ? Math.max(...state.education.map((p) => p.order)) + 1
                  : 0,
            },
          ],
        })),
      updateEducation: (data) =>
        set((state) => ({
          education: updateOrdered(state.education, data),
        })),
      removeEducation: (id) =>
        set((state) => ({
          education: removeOrdered(state.education, id),
        })),
    }),
    {
      name: "education-storage",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

export const useEducation = () => useEducationStore((state) => state.education);
export const useEducationItemById = (id: string) =>
  useEducationStore((state) => state.education.find((item) => item.id === id));

export const useEducationActions = () => ({
  addEducation: useEducationStore((state) => state.addEducation),
  updateEducation: useEducationStore((state) => state.updateEducation),
  removeEducation: useEducationStore((state) => state.removeEducation),
});
