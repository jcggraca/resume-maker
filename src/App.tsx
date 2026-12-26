import type { FC, ReactNode } from "react";
import { lazy, Suspense } from "react";
import BackToTop from "./components/BackToTop/BackToTop";
import Customization from "./components/Customization/Customization";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import Nav from "./components/Nav/Nav";
import PersonalInfo from "./components/PersonalInfo/PersonalInfo";
import PreviewPanel from "./components/Preview/PreviewPanel";
import Resumes from "./components/Resumes/Resumes";
import messages from "./i18n/messages";
import { useFormatMessage } from "./i18n/useFormatMessage";

const WorkExperience = lazy(
  async () => import("./components/WorkExperience/WorkExperience"),
);
const Education = lazy(async () => import("./components/Education/Education"));
const Skills = lazy(async () => import("./components/Skills/Skills"));
const Languages = lazy(async () => import("./components/Languages/Languages"));
const Certifications = lazy(
  async () => import("./components/Certifications/Certifications"),
);
const Projects = lazy(async () => import("./components/Projects/Projects"));
const Hobbies = lazy(async () => import("./components/Hobbies/Hobbies"));

const LazyWrapper: FC<{ children: ReactNode }> = ({ children }) => {
  const t = useFormatMessage();

  return (
    <Suspense fallback={<div>{t(messages.loading)}</div>}>{children}</Suspense>
  );
};

export default function App() {
  return (
    <>
      <Header />
      <div className="shell">
        <Nav />

        <div className="workspace">
          <main className="main">
            <Resumes />
            <PersonalInfo />

            <LazyWrapper>
              <WorkExperience />
              <Education />
              <Skills />
              <Languages />
              <Certifications />
              <Projects />
              <Hobbies />
            </LazyWrapper>

            <Customization />
          </main>

          <PreviewPanel />
        </div>
      </div>

      <BackToTop />
      <Footer />
    </>
  );
}
