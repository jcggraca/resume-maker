import type { SelectHTMLAttributes } from "react";
import styles from "./Select.module.css";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  name: string;
  label: string;
}

export default function Select({
  name,
  label,
  children,
  ...rest
}: SelectProps) {
  return (
    <div className={styles.root}>
      <label htmlFor={name} className={styles.label}>
        {label}
      </label>
      <select id={name} name={name} className={styles.select} {...rest}>
        {children}
      </select>
    </div>
  );
}
