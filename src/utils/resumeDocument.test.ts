import { describe, expect, it } from "vitest";
import { getExampleResume } from "./example";
import {
  isResumeEmpty,
  normalizeResume,
  parseBackup,
  resumeFileName,
  serializeBackup,
} from "./resumeDocument";

const withoutIds = (value: unknown) =>
  JSON.parse(
    JSON.stringify(value, (key, item) => (key === "id" ? undefined : item)),
  );

describe("backups", () => {
  it("brings back what was exported", () => {
    const data = {
      ...getExampleResume("pt"),
      template: "Minimal",
      font: "Arimo",
      language: "pt" as const,
    };
    const [restored] = parseBackup(serializeBackup([{ name: "Mine", data }]));

    expect(restored.name).toBe("Mine");
    expect(withoutIds(restored.data)).toEqual(withoutIds(data));
  });

  it.each([
    ["text that is not JSON", "hello"],
    ["another JSON file", '{"name":"package"}'],
    [
      "a newer version",
      '{"format":"resume-maker-backup","version":2,"resumes":[{"data":{}}]}',
    ],
    [
      "a backup without resumes",
      '{"format":"resume-maker-backup","version":1,"resumes":[]}',
    ],
  ])("refuses %s", (_, content) => {
    expect(() => parseBackup(content)).toThrow();
  });
});

describe("normalizeResume", () => {
  it("repairs damaged data", () => {
    const resume = normalizeResume({
      personalInfo: { name: 42, email: "a@example.com" },
      works: [null, { company: "Example", points: "none" }],
      sections: ["hobbies", "unknown", "hobbies"],
      font: "Comic Sans",
    });

    expect(resume.personalInfo.name).toBe("");
    expect(resume.personalInfo.email).toBe("a@example.com");
    expect(resume.works).toMatchObject([
      { company: "Example", points: [], order: 0 },
    ]);
    expect(resume.sections[0]).toBe("hobbies");
    expect(new Set(resume.sections).size).toBe(7);
    expect(resume.font).toBe("Roboto");
  });

  it("tells a blank resume from one with content", () => {
    expect(isResumeEmpty(normalizeResume(null))).toBe(true);
    expect(isResumeEmpty(getExampleResume("en"))).toBe(false);
  });
});

it("makes a safe file name", () => {
  expect(resumeFileName(" Ana / Silva ")).toBe("resume-ana-silva.pdf");
  expect(resumeFileName("")).toBe("resume.pdf");
});
