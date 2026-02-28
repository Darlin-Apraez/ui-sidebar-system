import { clsx } from "clsx";
import styles from "./Button.module.css";

type Variant = "default" | "primary" | "ghost" | "danger";
type Size = "sm" | "md";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
};

export function Button({ className, variant = "default", size = "md", ...props }: ButtonProps) {
  return (
    <button
      className={clsx(
        styles.btn,
        variant === "primary" && styles.primary,
        variant === "ghost" && styles.ghost,
        variant === "danger" && styles.danger,
        size === "sm" && styles.sm,
        className
      )}
      {...props}
    />
  );
}

type IconButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
};

export function IconButton({
  className,
  variant = "default",
  size = "md",
  ...props
}: IconButtonProps) {
  return (
    <Button
      className={clsx(styles.iconBtn, className)}
      variant={variant}
      size={size}
      aria-label={props["aria-label"] ?? "Action"}
      {...props}
    />
  );
}