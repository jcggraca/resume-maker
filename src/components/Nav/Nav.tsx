import { useEffect, useRef, useState } from "react";
import messages from "../../i18n/messages";
import { useFormatMessage } from "../../i18n/useFormatMessage";
import styles from "./Nav.module.css";

interface Link {
  url: string;
  label: string;
}

const links: Link[] = [
  { url: "#resumes", label: "myResumes" },
  { url: "#personal", label: "personalInfo" },
  { url: "#work", label: "workExperience" },
  { url: "#education", label: "education" },
  { url: "#skills", label: "skills" },
  { url: "#languages", label: "languages" },
  { url: "#certifications", label: "certifications" },
  { url: "#projects", label: "projects" },
  { url: "#hobbies", label: "hobbies" },
  { url: "#customization", label: "customization" },
];

const TOLERANCE = 8;

export default function Nav() {
  const t = useFormatMessage();

  const [activeLink, setActiveLink] = useState<string>("");
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const updateActiveLink = () => {
      const { scrollHeight } = document.documentElement;
      const atEnd =
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >= scrollHeight - 1;
      const scrollPadding =
        Number.parseFloat(
          getComputedStyle(document.documentElement).scrollPaddingTop,
        ) || 0;

      const reached = links.filter(({ url }) => {
        const section = document.querySelector(url);
        if (!section) return false;

        const scrollMargin =
          Number.parseFloat(getComputedStyle(section).scrollMarginTop) || 0;
        return (
          section.getBoundingClientRect().top <=
          scrollPadding + scrollMargin + TOLERANCE
        );
      });

      const current = atEnd ? links.at(-1) : (reached.at(-1) ?? links[0]);
      setActiveLink(current?.url ?? "");
    };

    const observer = new ResizeObserver(updateActiveLink);
    observer.observe(document.body);
    window.addEventListener("scroll", updateActiveLink, { passive: true });
    window.addEventListener("resize", updateActiveLink);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateActiveLink);
      window.removeEventListener("resize", updateActiveLink);
    };
  }, []);

  useEffect(() => {
    const link = list.current?.querySelector<HTMLElement>("[aria-current]");
    if (list.current && link)
      list.current.scrollTo({
        left:
          link.offsetLeft - (list.current.clientWidth - link.offsetWidth) / 2,
      });
  }, [activeLink]);

  return (
    <nav className={styles.root}>
      <ul ref={list} className={styles.list}>
        {links.map((link) => (
          <li key={link.url}>
            <a
              className={`${styles.link} ${activeLink === link.url ? styles.isActive : ""}`}
              href={link.url}
              aria-current={activeLink === link.url ? "true" : undefined}
            >
              {t(messages[link.label as keyof typeof messages])}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
