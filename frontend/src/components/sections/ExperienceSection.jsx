import { MapPin } from 'lucide-react';
import { Reveal, SectionHeader } from '../effects/Reveal';
import { GlassCard } from '../ui/GlassCard';
export function ExperienceSection({ items }) {
    if (!items.length)
        return null;
    return (<section id="experience" className="py-20">
      <div className="max-w-6xl mx-auto px-4">
        <Reveal>
          <SectionHeader eyebrow="03 // Experience" title="Work Timeline"/>
        </Reveal>

        <div className="relative pl-6 sm:pl-8 border-l border-[var(--border)] space-y-8">
          {items.map((item, idx) => (<Reveal key={item.id} delay={idx * 0.06} className="relative">
              <span className="absolute -left-[31px] sm:-left-[39px] top-6 w-3.5 h-3.5 rounded-full accent-bg ring-4 ring-[var(--bg)]"/>
              <GlassCard className="p-6">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-xl font-semibold">{item.role}</h3>
                    <p className="accent-text font-medium text-sm mt-0.5">{item.company}</p>
                  </div>
                  <div className="text-right">
                    <span className="inline-block font-mono-code text-xs px-3 py-1 rounded-full bg-white/5 border border-[var(--border)]">
                      {item.startDate} — {item.isCurrent ? 'Present' : item.endDate || 'Present'}
                    </span>
                    {item.location && (<p className="text-xs text-[var(--text-soft)] mt-1 flex items-center justify-end gap-1">
                        <MapPin className="w-3 h-3"/> {item.location}
                      </p>)}
                  </div>
                </div>

                {item.description && (<p className="text-sm text-[var(--text-muted)] mt-4 leading-relaxed">{item.description}</p>)}

                {item.highlights.length > 0 && (<ul className="mt-4 space-y-1.5 text-sm text-[var(--text-muted)] list-disc pl-5">
                    {item.highlights.map((h, i) => (<li key={i}>{h}</li>))}
                  </ul>)}
              </GlassCard>
            </Reveal>))}
        </div>
      </div>
    </section>);
}
