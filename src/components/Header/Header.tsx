import type { Locale } from "../../utils/types";
import { FileUser, Moon, Sun } from "lucide-react";
import { useEffect } from "react";
import messages from "../../i18n/messages";
import { useFormatMessage } from "../../i18n/useFormatMessage";
import {
  useLocale,
  useSettingActions,
  useTheme,
} from "../../store/settingStore";
import PreviewButton from "../Preview/PreviewButton";
import Button from "../ui/Button/Button";
import styles from "./Header.module.css";

export default function Header() {
  const t = useFormatMessage();

  const theme = useTheme();
  const locale = useLocale();

  const { setLocale, setTheme } = useSettingActions();

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <header className={styles.root}>
      <div className={styles.inner}>
        <h1 className={styles.title}>
          <FileUser className={styles.titleIcon} aria-hidden="true" />
          <span className={styles.titleText}>Resume Maker</span>
        </h1>

        <div className={styles.rightSide}>
          <PreviewButton />

          <div className={styles.language}>
            <label className="sr-only" htmlFor="language-select">
              {t(messages.selectLanguage)}
            </label>
            <select
              id="language-select"
              className={styles.select}
              onChange={(e) => setLocale(e.target.value as Locale)}
              value={locale}
            >
              <option value="en">{t(messages.english)}</option>
              <option value="pt">{t(messages.portuguese)}</option>
            </select>
          </div>

          <Button
            variant="borderless"
            onlyIcon
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label={`
              ${t(messages.switchTheme)}
              ${" "}
              ${theme === "dark" ? t(messages.light) : t(messages.dark)}
              ${" "}
              ${t(messages.mode)}
            `}
          >
            {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          </Button>
        </div>
      </div>
    </header>
  );
}
