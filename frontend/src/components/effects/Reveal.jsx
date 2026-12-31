import { motion } from 'framer-motion';
export function Reveal({ children, className = '', delay = 0, }) {
    return (<motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }} className={className}>
      {children}
    </motion.div>);
}
export function SectionHeader({ eyebrow, title, subtitle, }) {
    return (<div className="mb-12 max-w-2xl">
      <span className="inline-block font-mono-code text-xs uppercase tracking-[0.2em] accent-text mb-3">
        {eyebrow}
      </span>
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight gradient-text">{title}</h2>
      {subtitle && <p className="mt-3 text-[var(--text-muted)] text-base leading-relaxed">{subtitle}</p>}
    </div>);
}
