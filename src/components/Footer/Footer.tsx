import messages from "../../i18n/messages";
import { useFormatMessage } from "../../i18n/useFormatMessage";
import styles from "./Footer.module.css";

export default function Footer() {
  const t = useFormatMessage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <span>
          {`© ${currentYear} `}
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://joaograca.dev"
          >
            João Graça
          </a>
        </span>
        <span>
          {`${t(messages.footerMessage)} `}
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://github.com/jcggraca/resume-maker"
          >
            Github
          </a>
        </span>
      </div>
    </footer>
  );
}
