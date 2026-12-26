import type { Skill } from "../utils/types";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { removeOrdered, updateOrdered } from "../utils/order";

interface useSkillState {
  skills: Skill[];
  addSkill: () => void;
  updateSkill: (data: Partial<Skill> & { id: string }) => void;
  removeSkill: (id: string) => void;
}

export const useSkillStore = create(
  persist<useSkillState>(
    (set) => ({
      skills: [],
      addSkill: () =>
        set((state) => ({
          skills: [
            ...state.skills,
            {
              id: crypto.randomUUID(),
              name: "",
              description: "",
              order:
                state.skills.length > 0
                  ? Math.max(...state.skills.map((p) => p.order)) + 1
                  : 0,
            },
          ],
        })),
      updateSkill: (data) =>
        set((state) => ({
          skills: updateOrdered(state.skills, data),
        })),
      removeSkill: (id) =>
        set((state) => ({
          skills: removeOrdered(state.skills, id),
        })),
    }),
    {
      name: "skill-storage",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

export const useSkills = () => useSkillStore((state) => state.skills);

export const useSkillActions = () => ({
  addSkill: useSkillStore((state) => state.addSkill),
  updateSkill: useSkillStore((state) => state.updateSkill),
  removeSkill: useSkillStore((state) => state.removeSkill),
});
