import { useFont } from "../../store/customizationStore";
import { usePersonalStore } from "../../store/personalStore";
import styles from "./Customization.module.css";

const layouts: Record<string, string> = {
  Standard: styles.centred,
  Margin: styles.margin,
  Banner: styles.banner,
};

const RULED = ["Standard", "Minimal"];

interface SheetProps {
  template: string;
}

export default function Sheet({ template }: SheetProps) {
  const font = useFont();
  const name = usePersonalStore((state) => state.name);
  const jobTitle = usePersonalStore((state) => state.jobTitle);

  return (
    <span
      aria-hidden="true"
      className={`${styles.sheet} ${layouts[template] ?? ""}`}
      style={{ fontFamily: `'${font}'` }}
    >
      <span className={styles.top}>
        {name ? (
          <span className={styles.sheetName}>{name}</span>
        ) : (
          <span className={styles.head} />
        )}

        {jobTitle && <span className={styles.sheetJob}>{jobTitle}</span>}

        <span className={`${styles.line} ${styles.short}`} />
      </span>

      {template === "Minimal" && <span className={styles.rule} />}

      {["summary", "work", "skills"].map((section) => (
        <span key={section} style={{ display: "contents" }}>
          <span className={styles.head} />
          {RULED.includes(template) && <span className={styles.rule} />}
          <span className={styles.line} />
          <span className={styles.line} />
        </span>
      ))}
    </span>
  );
}
