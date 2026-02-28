import { clsx } from "clsx";
import styles from "./Input.module.css";

type BaseProps = {
  label?: string;
  hint?: string;
  error?: string;
  className?: string;
};

export function Input({
  label,
  hint,
  error,
  className,
  ...props
}: BaseProps & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className={clsx(styles.field, className)}>
      {label ? <div className={styles.label}>{label}</div> : null}
      <input className={styles.control} {...props} />
      {error ? <div className={styles.error}>{error}</div> : hint ? <div className={styles.hint}>{hint}</div> : null}
    </div>
  );
}

export function Textarea({
  label,
  hint,
  error,
  className,
  ...props
}: BaseProps & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <div className={clsx(styles.field, className)}>
      {label ? <div className={styles.label}>{label}</div> : null}
      <textarea className={clsx(styles.control, styles.textarea)} {...props} />
      {error ? <div className={styles.error}>{error}</div> : hint ? <div className={styles.hint}>{hint}</div> : null}
    </div>
  );
}