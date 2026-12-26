import {
  useCustomizationActions,
  useFont,
} from "../../store/customizationStore";
import { FONTS } from "../../utils/customization";
import styles from "./Customization.module.css";

export default function Font() {
  const font = useFont();
  const { setFont } = useCustomizationActions();

  return (
    <div className={styles.list}>
      {FONTS.map((item) => (
        <button
          key={item.name}
          type="button"
          onClick={() => setFont(item.name)}
          aria-pressed={font === item.name}
          className={`${styles.font} ${font === item.name ? styles.active : ""}`}
          style={{ fontFamily: `'${item.name}'` }}
        >
          <span className={styles.sample} aria-hidden="true">
            Aa
          </span>
          {item.name}
        </button>
      ))}
    </div>
  );
}
