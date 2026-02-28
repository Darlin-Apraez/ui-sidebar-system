type StackProps = {
  gap?: number;
  children: React.ReactNode;
};

export function Stack({ gap = 12, children }: StackProps) {
  return <div style={{ display: "grid", gap }}>{children}</div>;
}

type GridProps = {
  cols?: number;
  gap?: number;
  children: React.ReactNode;
};

export function Grid({ cols = 2, gap = 12, children }: GridProps) {
  return <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, gap }}>{children}</div>;
}