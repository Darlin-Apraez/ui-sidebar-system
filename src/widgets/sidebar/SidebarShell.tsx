import styles from "./SidebarShell.module.css";

type SidebarShellProps = {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  footer?: React.ReactNode;
  children: React.ReactNode;
  height?: number;
};

export function SidebarShell({ title, subtitle, actions, children, footer, height }: SidebarShellProps) {
  return (
    <div className={styles.shell} style={height ? { height } : undefined}>
      <div className={styles.header}>
        <div className={styles.titleWrap}>
          <h2 className={styles.title}>{title}</h2>
          {subtitle ? <div className={styles.subtitle}>{subtitle}</div> : null}
        </div>

        {actions ? <div className={styles.actions}>{actions}</div> : null}
      </div>

      <div className={styles.body}>{children}</div>
      {footer ? <div className={styles.footer}>{footer}</div> : null}
    </div>
  );
}