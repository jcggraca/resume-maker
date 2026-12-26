import type { Certification } from "../utils/types";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { removeOrdered, updateOrdered } from "../utils/order";

interface useCertificationState {
  certifications: Certification[];
  addCertification: () => void;
  updateCertification: (data: Partial<Certification>) => void;
  removeCertification: (id: string) => void;
}

export const useCertificationStore = create<useCertificationState>()(
  persist(
    (set) => ({
      certifications: [],

      addCertification: () =>
        set((state) => ({
          certifications: [
            ...state.certifications,
            {
              id: crypto.randomUUID(),
              name: "",
              description: "",
              date: "",
              order: state.certifications.length,
            },
          ],
        })),

      updateCertification: (data) =>
        set((state) => ({
          certifications: updateOrdered(state.certifications, data),
        })),
      removeCertification: (id) =>
        set((state) => ({
          certifications: removeOrdered(state.certifications, id),
        })),
    }),
    {
      name: "certification-storage",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

export const useCertifications = () =>
  useCertificationStore((state) => state.certifications);

export const useCertificationActions = () => {
  const addCertification = useCertificationStore(
    (state) => state.addCertification,
  );
  const updateCertification = useCertificationStore(
    (state) => state.updateCertification,
  );
  const removeCertification = useCertificationStore(
    (state) => state.removeCertification,
  );

  return { addCertification, updateCertification, removeCertification };
};
