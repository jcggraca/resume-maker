import {
  useCustomizationActions,
  useTemplate,
} from "../../store/customizationStore";
import { TEMPLATES } from "../../utils/customization";
import styles from "./Customization.module.css";
import Sheet from "./Sheet";

export default function Template() {
  const template = useTemplate();
  const { setTemplate } = useCustomizationActions();

  return (
    <div className={styles.sheets}>
      {TEMPLATES.map((item) => (
        <button
          key={item.name}
          type="button"
          onClick={() => setTemplate(item.name)}
          aria-pressed={template === item.name}
          className={`${styles.template} ${template === item.name ? styles.active : ""}`}
        >
          <Sheet template={item.name} />
          <span className={styles.name}>{item.name}</span>
        </button>
      ))}
    </div>
  );
}
