// @vitest-environment node
import type { ResumeDocument } from "./types";
import { renderToBuffer } from "@react-pdf/renderer";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";
import { beforeAll, describe, expect, it } from "vitest";
import { FONTS, TEMPLATES } from "./customization";
import { getExampleResume } from "./example";
import { registerFonts } from "./registerFonts";
import { normalizeResume } from "./resumeDocument";
import { createResumeElement } from "./resumePdf";

const templates = TEMPLATES.map(({ name }) => name);

async function readPages(
  resume: Partial<ResumeDocument>,
  language: "en" | "pt" = "en",
) {
  const buffer = await renderToBuffer(
    createResumeElement({ ...normalizeResume(null), ...resume }, language),
  );
  const task = getDocument({ data: new Uint8Array(buffer) });
  const pdf = await task.promise;
  const pages: string[] = [];
  for (let number = 1; number <= pdf.numPages; number++) {
    const { items } = await (await pdf.getPage(number)).getTextContent();
    pages.push(
      items
        .map((item) => ("str" in item ? item.str : ""))
        .join(" ")
        .replace(/\s+/g, " ")
        .toLowerCase(),
    );
  }
  await task.destroy();
  return pages;
}

const works = (count: number, points: number, words = 12) =>
  normalizeResume({
    works: Array.from({ length: count }, (_, work) => ({
      company: `Company${work}x`,
      points: Array.from({ length: points }, (_, point) => ({
        description: `start${work}p${point} ${"word ".repeat(words)}end${work}p${point}`,
      })),
    })),
  }).works;

beforeAll(() => {
  registerFonts(
    decodeURIComponent(new URL("../../public", import.meta.url).pathname),
  );
});

describe.each(templates)("%s template", (template) => {
  it("prints the content with every font", async () => {
    for (const { name: font } of FONTS) {
      const [page] = await readPages({
        ...getExampleResume("en"),
        template,
        font,
      });
      expect(page).toContain("ana silva");
      expect(page).toContain("example studio");
      expect(page).toContain("work experience");
    }
  });

  it("follows the chosen section order", async () => {
    const resume = { ...getExampleResume("en"), template };
    const [before] = await readPages(resume);
    const [after] = await readPages({
      ...resume,
      sections: [
        "education",
        "works",
        "skills",
        "languages",
        "certifications",
        "projects",
        "hobbies",
      ],
    });

    expect(before.indexOf("work experience")).toBeLessThan(
      before.indexOf("example university"),
    );
    expect(after.indexOf("work experience")).toBeGreaterThan(
      after.indexOf("example university"),
    );
  });

  it("titles the sections in the chosen language", async () => {
    const [page] = await readPages(
      { ...getExampleResume("en"), template },
      "pt",
    );
    expect(page).toContain("experiência profissional");
    expect(page).toContain("presente");
  });

  it("never splits a short job across pages", async () => {
    const pages = await readPages({ template, works: works(12, 5) });
    expect(pages.length).toBeGreaterThan(1);

    for (let work = 0; work < 12; work++) {
      const start = pages.findIndex((page) => page.includes(`company${work}x`));
      const end = pages.findIndex((page) => page.includes(`end${work}p4`));
      expect(start).toBeGreaterThanOrEqual(0);
      expect(end).toBe(start);
    }
  });

  it("prints all of a job longer than a page", async () => {
    const pages = (await readPages({ template, works: works(1, 60, 30) })).join(
      " ",
    );
    for (let point = 0; point < 60; point++)
      expect(pages).toContain(`end0p${point}`);
  });
});

describe.each(["Margin", "Banner"])("%s template text", (template) => {
  it("never breaks names, addresses or links with a hyphen", async () => {
    const email = "maria.francisca.vasconcelos.albuquerque@example-company.com";
    const resume = normalizeResume({
      template,
      personalInfo: {
        name: "Maria Francisca de Vasconcelos Albuquerque",
        email,
      },
      projects: [
        {
          name: "Example",
          link: "https://github.com/example/a-project-with-quite-a-long-name",
        },
      ],
      works: [{ company: "Example" }],
    });
    const [page] = await readPages(resume, "pt");
    expect(page).toContain("vasconcelos albuquerque");
    expect(page).toContain(email);
    expect(page).toContain(
      "github.com/example/a-project-with-quite-a-long-name",
    );
    expect(page).toContain("experiência profissional");
  });
});
