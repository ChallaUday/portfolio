import { DynamicIcon } from '../../lib/icons';
import { Reveal, SectionHeader } from '../effects/Reveal';

export function SkillsSection({ categories }) {
  if (!categories || !categories.length) return null;

  const allSkills = categories.flatMap((c) => c.items.map((i) => i.name));

  return (
    <section id="skills" className="py-24 border-t border-[var(--border)]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <Reveal>
          <SectionHeader
            eyebrow="02 // Capabilities"
            title="Technical Stack"
            subtitle="Core languages, frameworks, and tools I build production software with."
          />
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 border border-[var(--border)] rounded-xl overflow-hidden bg-[var(--bg-elevated)] divide-y sm:divide-y-0 sm:gap-px sm:bg-[var(--border)]">
          {categories.map((cat, idx) => (
            <Reveal key={cat.id} delay={idx * 0.04} className="bg-[var(--bg-elevated)] p-6 sm:p-7 h-full">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-8 h-8 rounded-md border border-[var(--border)] bg-[var(--bg)] accent-text flex items-center justify-center">
                  <DynamicIcon name={cat.icon} className="w-4 h-4" />
                </div>
                <h3 className="font-semibold text-[15px] tracking-tight">{cat.name}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <span
                    key={item.id}
                    className="font-mono-code text-xs px-2.5 py-1 rounded-md border border-[var(--border)] bg-[var(--bg)] text-[var(--text-muted)] hover:border-[var(--accent)] hover:text-[var(--text)] transition-colors"
                  >
                    {item.name}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>

        {allSkills.length >= 4 && (
          <div className="mt-10 overflow-hidden border-y border-[var(--border)] py-3.5">
            <div className="animate-marquee flex items-center gap-10 whitespace-nowrap">
              {[...allSkills, ...allSkills].map((skill, idx) => (
                <span
                  key={`${skill}-${idx}`}
                  className="font-mono-code text-xs uppercase tracking-[0.18em] text-[var(--text-soft)]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
