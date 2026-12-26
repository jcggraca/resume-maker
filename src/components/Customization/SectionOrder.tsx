import messages from "../../i18n/messages";
import { useFormatMessage } from "../../i18n/useFormatMessage";
import {
  useCustomizationActions,
  useSections,
} from "../../store/customizationStore";
import { SECTION_LABELS } from "../../utils/customization";
import OrderButtons from "../OrderButtons/OrderButtons";
import styles from "./Customization.module.css";

export default function SectionOrder() {
  const t = useFormatMessage();
  const sections = useSections();
  const { moveSection } = useCustomizationActions();

  return (
    <ol className={styles.order}>
      {sections.map((id, order) => {
        const label = t(messages[SECTION_LABELS[id]]);

        return (
          <li key={id} className={styles.orderItem}>
            <span className={styles.orderName}>{label}</span>
            <OrderButtons
              item={{ id, order }}
              list={sections}
              label={label}
              onClick={({ order: position }) => moveSection(id, position)}
            />
          </li>
        );
      })}
    </ol>
  );
}
