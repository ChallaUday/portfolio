import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { Reveal, SectionHeader } from '../effects/Reveal';
import { GlassCard } from '../ui/GlassCard';
function AnimatedCounter({ stat }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true });
    const [count, setCount] = useState(0);
    useEffect(() => {
        if (!inView)
            return;
        const target = stat.value;
        const duration = 900;
        const start = performance.now();
        let raf = 0;
        const tick = (now) => {
            const progress = Math.min(1, (now - start) / duration);
            setCount(Math.round(target * (1 - Math.pow(1 - progress, 3))));
            if (progress < 1)
                raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [inView, stat.value]);
    return (<div ref={ref} className="glass rounded-2xl p-4 text-center">
      <p className="font-heading text-3xl font-bold accent-text">
        {count}
        {stat.suffix || ''}
      </p>
      <p className="text-xs text-[var(--text-muted)] mt-1">{stat.label}</p>
    </div>);
}
export function AboutSection({ settings }) {
    return (<section id="about" className="py-20">
      <div className="max-w-6xl mx-auto px-4">
        <Reveal>
          <SectionHeader eyebrow="01 // About" title={settings.aboutTitle || 'About Me'}/>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {settings.aboutPhotoUrl && (<Reveal className="lg:col-span-4">
              <div className="glass rounded-2xl p-2 overflow-hidden">
                <img src={settings.aboutPhotoUrl} alt={settings.fullName} className="w-full h-72 object-cover rounded-xl"/>
              </div>
            </Reveal>)}

          <Reveal className={settings.aboutPhotoUrl ? 'lg:col-span-8 space-y-6' : 'lg:col-span-12 space-y-6'}>
            <GlassCard className="p-6 sm:p-8">
              <p className="text-[var(--text-muted)] leading-relaxed whitespace-pre-line text-base">
                {settings.aboutStory}
              </p>

              {settings.quickFacts.length > 0 && (<div className="grid sm:grid-cols-3 gap-4 mt-6 pt-6 border-t border-[var(--border)]">
                  {settings.quickFacts.map((fact, idx) => (<div key={idx}>
                      <p className="text-xs uppercase tracking-wider text-[var(--text-soft)]">{fact.label}</p>
                      <p className="font-medium text-sm mt-1">{fact.value}</p>
                    </div>))}
                </div>)}
            </GlassCard>

            {settings.counters.length > 0 && (<div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {settings.counters.map((stat, idx) => (<AnimatedCounter key={idx} stat={stat}/>))}
              </div>)}
          </Reveal>
        </div>
      </div>
    </section>);
}
