export function GlassCard({ children, className = '' }) {
  return (
    <div
      className={`rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] transition-colors duration-200 hover:border-[var(--border-hover)] ${className}`}
    >
      {children}
    </div>
  );
}
