import { DynamicIcon } from '../../lib/icons';
import { Reveal, SectionHeader } from '../effects/Reveal';
import { GlassCard } from '../ui/GlassCard';
export function ServicesSection({ items }) {
    if (!items.length)
        return null;
    return (<section id="services" className="py-20">
      <div className="max-w-6xl mx-auto px-4">
        <Reveal>
          <SectionHeader eyebrow="05 // Services" title="What I Can Do"/>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((service, idx) => (<Reveal key={service.id} delay={idx * 0.05}>
              <GlassCard className="p-6 h-full">
                <div className="w-11 h-11 rounded-2xl bg-[rgba(var(--accent-rgb)/0.14)] accent-text flex items-center justify-center mb-4">
                  <DynamicIcon name={service.icon} className="w-5 h-5"/>
                </div>
                <h3 className="text-lg font-semibold">{service.title}</h3>
                <p className="text-sm text-[var(--text-muted)] mt-2 leading-relaxed">{service.description}</p>
              </GlassCard>
            </Reveal>))}
        </div>
      </div>
    </section>);
}
