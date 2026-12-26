import { useCertificationStore } from "./certificationStore";
import { useCustomizationStore } from "./customizationStore";
import { useEducationStore } from "./educationStore";
import { useHobbyStore } from "./hobbyStore";
import { useLanguageStore } from "./languageStore";
import { usePersonalStore } from "./personalStore";
import { useProjectStore } from "./projectStore";
import { useResumeStore } from "./resumeStore";
import { useSettingStore } from "./settingStore";
import { useSkillStore } from "./skillStore";
import { useWorkStore } from "./workStore";

const stores = [
  useCertificationStore,
  useCustomizationStore,
  useEducationStore,
  useHobbyStore,
  useLanguageStore,
  usePersonalStore,
  useProjectStore,
  useResumeStore,
  useSettingStore,
  useSkillStore,
  useWorkStore,
];

export function syncTabs() {
  window.addEventListener("storage", (event) => {
    const store = stores.find(
      ({ persist }) => persist.getOptions().name === event.key,
    );
    void store?.persist.rehydrate();
  });
}
