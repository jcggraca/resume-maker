import type { Project } from "../utils/types";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { removeOrdered, updateOrdered } from "../utils/order";

interface useProjectState {
  projects: Project[];
  addProject: () => void;
  updateProject: (data: Partial<Project>) => void;
  removeProject: (id: string) => void;
}

export const useProjectStore = create(
  persist<useProjectState>(
    (set) => ({
      projects: [],
      addProject: () =>
        set((state) => ({
          projects: [
            ...state.projects,
            {
              id: crypto.randomUUID(),
              name: "",
              description: "",
              link: "",
              order:
                state.projects.length > 0
                  ? Math.max(...state.projects.map((p) => p.order)) + 1
                  : 0,
            },
          ],
        })),
      updateProject: (data) =>
        set((state) => ({
          projects: updateOrdered(state.projects, data),
        })),
      removeProject: (id) =>
        set((state) => ({
          projects: removeOrdered(state.projects, id),
        })),
    }),
    {
      name: "project-storage",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

export const useProjects = () => useProjectStore((state) => state.projects);

export const useProjectActions = () => ({
  addProject: useProjectStore((state) => state.addProject),
  updateProject: useProjectStore((state) => state.updateProject),
  removeProject: useProjectStore((state) => state.removeProject),
});
