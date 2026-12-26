import messages from "../../i18n/messages";
import { useFormatMessage } from "../../i18n/useFormatMessage";
import styles from "./Customization.module.css";
import Font from "./Font";
import ResumeLanguage from "./ResumeLanguage";
import SectionOrder from "./SectionOrder";
import Template from "./Template";

export default function Customization() {
  const t = useFormatMessage();

  return (
    <section className="section" id="customization">
      <h2>{t(messages.customization)}</h2>

      <div className={styles.group}>
        <h3>{t(messages.template)}</h3>
        <Template />
      </div>

      <div className={styles.group}>
        <h3>{t(messages.fonts)}</h3>
        <Font />
      </div>

      <div className="formGrid">
        <ResumeLanguage />
      </div>

      <div className={styles.group}>
        <h3>{t(messages.sectionOrder)}</h3>
        <SectionOrder />
      </div>
    </section>
  );
}
