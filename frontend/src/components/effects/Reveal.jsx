import { motion } from 'framer-motion';

export function Reveal({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeader({ eyebrow, title, subtitle }) {
  return (
    <div className="mb-12 pb-6 border-b border-[var(--border)] flex flex-col md:flex-row md:items-end md:justify-between gap-4">
      <div className="space-y-2.5 max-w-xl">
        <span className="inline-flex items-center gap-2 font-mono-code text-[11px] uppercase tracking-[0.2em] text-[var(--text-soft)]">
          <span className="w-4 h-px accent-bg inline-block" />
          {eyebrow}
        </span>
        <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text)]">
          {title}
        </h2>
      </div>
      {subtitle && (
        <p className="text-sm text-[var(--text-muted)] max-w-sm leading-relaxed md:text-right">
          {subtitle}
        </p>
      )}
    </div>
  );
}
