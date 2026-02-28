import { clsx } from "clsx";
import styles from "./Chip.module.css";

type ChipProps = {
  active?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
};

export function Chip({ active, children, onClick }: ChipProps) {
  return (
    <button type="button" className={clsx(styles.chip, active && styles.on)} onClick={onClick}>
      {children}
    </button>
  );
}