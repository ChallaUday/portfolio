import { DynamicIcon } from '../../lib/icons';
import { Reveal, SectionHeader } from '../effects/Reveal';
import { GlassCard } from '../ui/GlassCard';
export function SkillsSection({ categories }) {
    if (!categories.length)
        return null;
    const allSkills = categories.flatMap((c) => c.items.map((i) => i.name));
    return (<section id="skills" className="py-20">
      <div className="max-w-6xl mx-auto px-4">
        <Reveal>
          <SectionHeader eyebrow="02 // Skills" title="Tools & Technologies" subtitle="Organized by focus area — focused on what I actually build with."/>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((cat, idx) => (<Reveal key={cat.id} delay={idx * 0.05}>
              <GlassCard className="p-6 h-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[rgba(var(--accent-rgb)/0.15)] accent-text flex items-center justify-center">
                    <DynamicIcon name={cat.icon} className="w-5 h-5"/>
                  </div>
                  <h3 className="font-semibold text-lg">{cat.name}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((item) => (<span key={item.id} className="px-3 py-1.5 rounded-xl text-xs font-medium border border-[var(--border)] bg-white/5 hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors">
                      {item.name}
                    </span>))}
                </div>
              </GlassCard>
            </Reveal>))}
        </div>

        {/* Tech-logo / skill marquee */}
        {allSkills.length >= 4 && (<div className="mt-12 overflow-hidden rounded-2xl glass py-4">
            <div className="animate-marquee flex items-center gap-8 whitespace-nowrap">
              {[...allSkills, ...allSkills].map((skill, idx) => (<span key={`${skill}-${idx}`} className="font-mono-code text-sm text-[var(--text-muted)] flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full accent-bg"/>
                  {skill}
                </span>))}
            </div>
          </div>)}
      </div>
    </section>);
}
