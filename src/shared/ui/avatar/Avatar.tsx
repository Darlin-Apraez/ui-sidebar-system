import styles from "./Avatar.module.css";

function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  const a = parts[0]?.[0] ?? "";
  const b = parts[1]?.[0] ?? "";
  return (a + b).toUpperCase();
}

type AvatarProps = {
  name: string;
  src?: string;
};

export function Avatar({ name, src }: AvatarProps) {
  if (src) {
    return (
      <div className={styles.avatar}>
        <img src={src} alt={name} className={styles.img} />
      </div>
    );
  }

  return <div className={styles.avatar}>{initials(name)}</div>;
}