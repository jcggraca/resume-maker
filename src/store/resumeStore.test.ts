import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { normalizeResume } from "../utils/resumeDocument";
import { useCustomizationStore } from "./customizationStore";
import { usePersonalStore } from "./personalStore";
import {
  addResumes,
  createResume,
  deleteResume,
  duplicateResume,
  getAllResumes,
  openResume,
  setOpenResume,
  useResumeStore,
} from "./resumeStore";
import { useWorkStore } from "./workStore";

const setName = (name: string) =>
  usePersonalStore.getState().setPersonalInfo({ name });
const openName = () => usePersonalStore.getState().name;
const allNames = () =>
  getAllResumes().map(({ data }) => data.personalInfo.name);

beforeEach(() => {
  useResumeStore.setState({
    resumes: [{ id: "default", name: "", data: null }],
    activeId: "default",
  });
  setOpenResume(normalizeResume(null));
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("several resumes", () => {
  it("keeps each resume separate when switching", () => {
    setName("First");
    createResume("Second");
    expect(openName()).toBe("");

    setName("Second");
    openResume("default");
    expect(openName()).toBe("First");
    expect(allNames()).toEqual(["First", "Second"]);
  });

  it("duplicates content and layout without linking the two", () => {
    setName("Original");
    useWorkStore.getState().addWork();
    useCustomizationStore.getState().setFont("Inter");
    duplicateResume("Copy");

    expect(useCustomizationStore.getState().font).toBe("Inter");
    setName("Changed");
    useWorkStore.getState().removeWork(useWorkStore.getState().works[0].id);

    openResume("default");
    expect(openName()).toBe("Original");
    expect(useWorkStore.getState().works).toHaveLength(1);
  });

  it("never deletes the only resume", () => {
    setName("Only");
    deleteResume();
    expect(allNames()).toEqual(["Only"]);
  });

  it("deletes the open resume and opens its neighbour", () => {
    setName("First");
    createResume("");
    setName("Second");
    openResume("default");

    deleteResume();
    expect(allNames()).toEqual(["Second"]);
    expect(openName()).toBe("Second");
  });

  it("keeps existing resumes when importing", () => {
    setName("Mine");
    addResumes([
      {
        name: "Imported",
        data: { ...normalizeResume(null), hobbies: "Chess" },
      },
    ]);
    expect(getAllResumes()).toHaveLength(2);
    expect(allNames()[0]).toBe("Mine");
  });

  it("leaves the open resume alone when the browser storage is full", () => {
    setName("Mine");
    vi.spyOn(Storage.prototype, "setItem").mockImplementationOnce(() => {
      throw new DOMException("full", "QuotaExceededError");
    });

    expect(() => createResume("")).toThrow();
    expect(openName()).toBe("Mine");
    expect(useResumeStore.getState().activeId).toBe("default");
    expect(getAllResumes()).toHaveLength(1);
  });
});

it("saves edits in the browser", () => {
  setName("Saved");
  expect(JSON.parse(localStorage.getItem("personal-storage")!).state.name).toBe(
    "Saved",
  );
});

it("deletes a bullet point", () => {
  const { addWork, addWorkPoint, removeWorkPoint } = useWorkStore.getState();
  addWork();
  addWorkPoint(useWorkStore.getState().works[0].id);
  const [work] = useWorkStore.getState().works;
  removeWorkPoint(work.id, work.points[0].id);

  expect(useWorkStore.getState().works[0].points).toEqual([
    { ...work.points[1], order: 0 },
  ]);
});

it("moves a section to a new position", () => {
  useCustomizationStore.getState().moveSection("education", 0);
  expect(useCustomizationStore.getState().sections.slice(0, 2)).toEqual([
    "education",
    "works",
  ]);
});
