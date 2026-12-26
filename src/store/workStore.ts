import type { Work, WorkPoint } from "../utils/types";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { removeOrdered, updateOrdered } from "../utils/order";

interface useWorkState {
  works: Work[];
  addWork: () => void;
  updateWork: (data: Partial<Work>) => void;
  removeWork: (id: string) => void;
  addWorkPoint: (id: string) => void;
  updateWorkPoint: (workID: string, data: Partial<WorkPoint>) => void;
  removeWorkPoint: (workID: string, pointID: string) => void;
}

export const useWorkStore = create(
  persist<useWorkState>(
    (set) => ({
      works: [],
      addWork: () =>
        set((state) => ({
          works: [
            ...state.works,
            {
              id: crypto.randomUUID(),
              company: "",
              role: "",
              location: "",
              startDate: "",
              endDate: "",
              currentlyWorking: false,
              points: [
                {
                  id: crypto.randomUUID(),
                  order: 0,
                  description: "",
                },
              ],
              order:
                state.works.length > 0
                  ? Math.max(...state.works.map((p) => p.order)) + 1
                  : 0,
            },
          ],
        })),
      updateWork: (data) =>
        set((state) => ({
          works: updateOrdered(state.works, data),
        })),
      removeWork: (id) =>
        set((state) => ({
          works: removeOrdered(state.works, id),
        })),
      addWorkPoint: (id) =>
        set((state) => ({
          works: state.works.map((item) =>
            item.id === id
              ? {
                  ...item,
                  points: [
                    ...item.points,
                    {
                      id: crypto.randomUUID(),
                      order:
                        item.points.length > 0
                          ? Math.max(...item.points.map((p) => p.order)) + 1
                          : 0,
                      description: "",
                    },
                  ],
                }
              : item,
          ),
        })),
      updateWorkPoint: (workID, data) =>
        set((state) => ({
          works: state.works.map((work) =>
            work.id === workID
              ? { ...work, points: updateOrdered(work.points, data) }
              : work,
          ),
        })),
      removeWorkPoint: (workID, pointID) =>
        set((state) => ({
          works: state.works.map((work) =>
            work.id === workID
              ? { ...work, points: removeOrdered(work.points, pointID) }
              : work,
          ),
        })),
    }),
    {
      name: "work-storage",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

export const useWorks = () => useWorkStore((state) => state.works);

export const useWorkActions = () => ({
  addWork: useWorkStore((state) => state.addWork),
  updateWork: useWorkStore((state) => state.updateWork),
  removeWork: useWorkStore((state) => state.removeWork),
  addWorkPoint: useWorkStore((state) => state.addWorkPoint),
  updateWorkPoint: useWorkStore((state) => state.updateWorkPoint),
  removeWorkPoint: useWorkStore((state) => state.removeWorkPoint),
});
