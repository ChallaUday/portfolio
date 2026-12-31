import { MapPin } from 'lucide-react';
import { Reveal, SectionHeader } from '../effects/Reveal';

export function ExperienceSection({ items }) {
  if (!items || !items.length) return null;

  return (
    <section id="experience" className="py-24 border-t border-[var(--border)]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <Reveal>
          <SectionHeader eyebrow="03 // Experience" title="Career Timeline" />
        </Reveal>

        <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {items.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.05}>
              <article className="py-8 grid md:grid-cols-12 gap-4 md:gap-8">
                {/* Left date column (Swiss grid) */}
                <div className="md:col-span-3 space-y-1">
                  <p className="font-mono-code text-xs text-[var(--text-soft)] uppercase tracking-wider">
                    {item.startDate} — {item.isCurrent ? 'Present' : item.endDate || 'Present'}
                  </p>
                  {item.location && (
                    <p className="text-xs text-[var(--text-soft)] flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> {item.location}
                    </p>
                  )}
                </div>

                {/* Right details column */}
                <div className="md:col-span-9 space-y-3">
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight">{item.role}</h3>
                    <p className="text-sm font-medium accent-text mt-0.5">{item.company}</p>
                  </div>

                  {item.description && (
                    <p className="text-sm sm:text-[15px] text-[var(--text-muted)] leading-relaxed max-w-[65ch]">
                      {item.description}
                    </p>
                  )}

                  {item.highlights && item.highlights.length > 0 && (
                    <ul className="space-y-1.5 text-sm text-[var(--text-muted)] pt-1">
                      {item.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="mt-2 w-1 h-1 rounded-full accent-bg shrink-0" />
                          <span className="leading-relaxed">{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
