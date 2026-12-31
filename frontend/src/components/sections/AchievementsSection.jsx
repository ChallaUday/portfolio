import { Trophy } from 'lucide-react';
import { Reveal, SectionHeader } from '../effects/Reveal';
import { GlassCard } from '../ui/GlassCard';
export function AchievementsSection({ items }) {
    if (!items.length)
        return null;
    return (<section id="achievements" className="py-20">
      <div className="max-w-6xl mx-auto px-4">
        <Reveal>
          <SectionHeader eyebrow="08 // Achievements" title="Milestones & Recognition"/>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item, idx) => (<Reveal key={item.id} delay={idx * 0.05}>
              <GlassCard className="p-6 h-full">
                <div className="flex items-center gap-2 accent-text text-xs font-mono-code mb-2">
                  <Trophy className="w-4 h-4"/>
                  {item.date || 'Milestone'}
                </div>
                <h3 className="font-semibold text-lg">{item.title}</h3>
                {item.organization && <p className="text-xs text-[var(--text-soft)] mt-0.5">{item.organization}</p>}
                {item.description && <p className="text-sm text-[var(--text-muted)] mt-3 leading-relaxed">{item.description}</p>}
              </GlassCard>
            </Reveal>))}
        </div>
      </div>
    </section>);
}
