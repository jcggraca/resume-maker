import type { InputHTMLAttributes } from "react";
import styles from "./Input.module.css";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  name: string;
  label?: string;
}

export default function Input({
  name,
  label,
  value,
  onChange,
  ...rest
}: InputProps) {
  return (
    <div className={styles.root}>
      <label htmlFor={name} className={styles.label}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        value={value ?? ""}
        onChange={onChange}
        className={styles.input}
        {...rest}
      />
    </div>
  );
}
