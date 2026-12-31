export function GlassCard({ children, className = '' }) {
    return (<div className={`glass rounded-2xl transition-colors duration-300 hover:border-[rgba(var(--accent-rgb)/0.38)] ${className}`}>
      {children}
    </div>);
}
