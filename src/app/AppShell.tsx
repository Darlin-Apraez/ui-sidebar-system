export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        padding: 24,
        display: "flex",
        gap: 24,
        alignItems: "flex-start",
        overflowX: "auto",
        overflowY: "hidden",
      }}
    >
      {children}
    </div>
  );
}