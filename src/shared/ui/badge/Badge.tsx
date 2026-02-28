import { clsx } from "clsx";
import styles from "./Badge.module.css";

type Tone = "default" | "success" | "warning" | "danger";

export function Badge({ tone = "default", children }: { tone?: Tone; children: React.ReactNode }) {
  return (
    <span className={clsx(styles.badge, tone !== "default" && styles[tone])}>
      <span className={styles.dot} />
      {children}
    </span>
  );
}