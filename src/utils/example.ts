import type { Locale, ResumeDocument } from "./types";
import { normalizeResume } from "./resumeDocument";

const personalInfo = {
  name: "Ana Silva",
  email: "ana@example.com",
  phone: "+351 900 000 000",
  linkedin: "linkedin.com/in/example",
  github: "github.com/example",
  website: "example.com",
};

const examples: Record<Locale, unknown> = {
  en: {
    personalInfo: {
      ...personalInfo,
      location: "Lisbon, Portugal",
      jobTitle: "Front End Developer",
      summary:
        "Front end developer with five years of experience building accessible web applications for small product teams.",
    },
    works: [
      {
        company: "Example Studio",
        role: "Front End Developer",
        location: "Lisbon",
        startDate: "Mar 2022",
        currentlyWorking: true,
        points: [
          {
            description:
              "Rebuilt the booking form, cutting the steps to finish a booking from seven to three.",
          },
          {
            description:
              "Set up automated accessibility checks that run on every release.",
          },
        ],
      },
      {
        company: "Example Shop",
        role: "Junior Developer",
        location: "Porto",
        startDate: "Sep 2019",
        endDate: "Feb 2022",
        points: [
          {
            description:
              "Built and maintained product pages in three languages.",
          },
        ],
      },
    ],
    skills: [
      {
        name: "Front End",
        description: "TypeScript, React, CSS, accessibility",
      },
      { name: "Tools", description: "Git, Vite, Figma" },
    ],
    languages: [
      { name: "Portuguese", level: "Native" },
      { name: "English", level: "C1" },
    ],
    education: [
      {
        institution: "Example University",
        degree: "BSc Computer Science",
        date: "2016 - 2019",
      },
    ],
  },
  pt: {
    personalInfo: {
      ...personalInfo,
      location: "Lisboa, Portugal",
      jobTitle: "Programadora Front End",
      summary:
        "Programadora front end com cinco anos de experiência a criar aplicações web acessíveis em pequenas equipas de produto.",
    },
    works: [
      {
        company: "Estúdio Exemplo",
        role: "Programadora Front End",
        location: "Lisboa",
        startDate: "Mar 2022",
        currentlyWorking: true,
        points: [
          {
            description:
              "Refiz o formulário de reservas, reduzindo de sete para três os passos necessários.",
          },
          {
            description:
              "Configurei testes automáticos de acessibilidade em cada lançamento.",
          },
        ],
      },
      {
        company: "Loja Exemplo",
        role: "Programadora Júnior",
        location: "Porto",
        startDate: "Set 2019",
        endDate: "Fev 2022",
        points: [
          {
            description: "Criei e mantive páginas de produto em três línguas.",
          },
        ],
      },
    ],
    skills: [
      {
        name: "Front End",
        description: "TypeScript, React, CSS, acessibilidade",
      },
      { name: "Ferramentas", description: "Git, Vite, Figma" },
    ],
    languages: [
      { name: "Português", level: "Nativo" },
      { name: "Inglês", level: "C1" },
    ],
    education: [
      {
        institution: "Universidade Exemplo",
        degree: "Licenciatura em Engenharia Informática",
        date: "2016 - 2019",
      },
    ],
  },
};

export const getExampleResume = (locale: Locale): ResumeDocument =>
  normalizeResume(examples[locale]);
