export function AuroraBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-grid-pattern" />
      <div
        className="absolute -top-32 left-1/4 w-[620px] h-[420px] rounded-full blur-[110px] opacity-25 dark:opacity-20"
        style={{ background: 'radial-gradient(circle, var(--accent) 0%, transparent 70%)' }}
      />
      <div
        className="absolute top-12 right-1/4 w-[520px] h-[380px] rounded-full blur-[110px] opacity-20 dark:opacity-15"
        style={{ background: 'radial-gradient(circle, #6366f1 0%, transparent 70%)' }}
      />
    </div>
  );
}
