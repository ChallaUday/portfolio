import { GraduationCap } from 'lucide-react';
import { Reveal, SectionHeader } from '../effects/Reveal';
import { GlassCard } from '../ui/GlassCard';
export function EducationSection({ items }) {
    if (!items.length)
        return null;
    return (<section id="education" className="py-20">
      <div className="max-w-6xl mx-auto px-4">
        <Reveal>
          <SectionHeader eyebrow="06 // Education" title="Academic Background"/>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-5">
          {items.map((edu, idx) => (<Reveal key={edu.id} delay={idx * 0.05}>
              <GlassCard className="p-6 h-full">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[rgba(var(--accent-rgb)/0.14)] accent-text flex items-center justify-center shrink-0">
                    <GraduationCap className="w-5 h-5"/>
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-lg">{edu.degree}</h3>
                    <p className="text-sm accent-text mt-0.5">{edu.institution}</p>
                    <p className="text-xs text-[var(--text-soft)] mt-1 font-mono-code">
                      {edu.startDate} — {edu.endDate || 'Present'} {edu.grade && `· ${edu.grade}`}
                    </p>
                    {edu.description && <p className="text-sm text-[var(--text-muted)] mt-3">{edu.description}</p>}
                  </div>
                </div>
              </GlassCard>
            </Reveal>))}
        </div>
      </div>
    </section>);
}
