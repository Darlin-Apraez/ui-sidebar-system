import styles from "./Select.module.css";

type Option = { value: string; label: string };

type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement> & {
  label?: string;
  options: Option[];
};

export function Select({ label, options, ...props }: SelectProps) {
  return (
    <div className={styles.field}>
      {label ? <div className={styles.label}>{label}</div> : null}
      <select className={styles.control} {...props}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}