import { clsx } from "clsx";
import styles from "./Card.module.css";

type Padding = "sm" | "md" | "lg";

type CardProps = {
  className?: string;
  padding?: Padding;
  children: React.ReactNode;
};

export function Card({ className, padding = "md", children }: CardProps) {
  return (
    <div
      className={clsx(
        styles.card,
        padding === "sm" && styles.padSm,
        padding === "md" && styles.padMd,
        padding === "lg" && styles.padLg,
        className
      )}
    >
      {children}
    </div>
  );
}