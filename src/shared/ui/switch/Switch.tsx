import { clsx } from "clsx";
import styles from "./Switch.module.css";

type SwitchProps = {
  checked: boolean;
  onChange: (next: boolean) => void;
  label?: string;
};

export function Switch({ checked, onChange, label }: SwitchProps) {
  return (
    <div className={styles.wrap}>
      <div
        role="switch"
        aria-checked={checked}
        tabIndex={0}
        className={clsx(styles.track, checked && styles.on)}
        onClick={() => onChange(!checked)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") onChange(!checked);
        }}
      >
        <div className={styles.thumb} />
      </div>
      {label ? <div className={styles.label}>{label}</div> : null}
    </div>
  );
}