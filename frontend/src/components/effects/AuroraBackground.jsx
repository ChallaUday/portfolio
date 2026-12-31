export function AuroraBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-grid-pattern" />
      <div
        className="absolute -top-48 left-1/2 -translate-x-1/2 w-[900px] h-[420px] rounded-full blur-[130px] opacity-[0.14] dark:opacity-[0.16]"
        style={{ background: 'radial-gradient(ellipse, var(--accent) 0%, transparent 72%)' }}
      />
    </div>
  );
}
