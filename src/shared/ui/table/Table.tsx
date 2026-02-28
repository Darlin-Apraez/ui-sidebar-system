import styles from "./Table.module.css";

export function TableWrap({ children }: { children: React.ReactNode }) {
  return <div className={styles.tableWrap}>{children}</div>;
}

export function Table({ children }: { children: React.ReactNode }) {
  return <table className={styles.table}>{children}</table>;
}

export function Th({ children }: { children: React.ReactNode }) {
  return <th className={styles.th}>{children}</th>;
}

export function Td({ children, mono }: { children: React.ReactNode; mono?: boolean }) {
  return <td className={`${styles.td} ${mono ? styles.mono : ""}`}>{children}</td>;
}