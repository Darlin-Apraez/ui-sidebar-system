import styles from "./Section.module.css";

type SectionProps = {
  title: string;
  hint?: string;
  right?: React.ReactNode;
  children: React.ReactNode;
};

export function Section({ title, hint, right, children }: SectionProps) {
  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <div>
          <p className={styles.title}>{title}</p>
          {hint ? <div className={styles.hint}>{hint}</div> : null}
        </div>
        {right ? <div>{right}</div> : null}
      </div>
      {children}
    </section>
  );
}