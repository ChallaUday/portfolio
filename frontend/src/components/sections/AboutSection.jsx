import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { Reveal, SectionHeader } from '../effects/Reveal';

function AnimatedCounter({ stat }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const target = stat.value;
    const duration = 850;
    const start = performance.now();
    let raf = 0;

    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      setCount(Math.round(target * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, stat.value]);

  return (
    <div ref={ref} className="pt-4 border-t border-[var(--border)]">
      <p className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text)]">
        {count}
        <span className="accent-text">{stat.suffix || ''}</span>
      </p>
      <p className="text-xs font-mono-code uppercase tracking-wider text-[var(--text-soft)] mt-1.5">
        {stat.label}
      </p>
    </div>
  );
}

export function AboutSection({ settings }) {
  return (
    <section id="about" className="py-24 border-t border-[var(--border)]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <Reveal>
          <SectionHeader
            eyebrow="01 // About"
            title={settings.aboutTitle || 'Background'}
          />
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <Reveal className={settings.aboutPhotoUrl ? 'lg:col-span-7 space-y-8' : 'lg:col-span-8 space-y-8'}>
            <p className="text-[var(--text-muted)] text-[16px] sm:text-[17px] leading-[1.8] whitespace-pre-line max-w-[65ch]">
              {settings.aboutStory}
            </p>

            {settings.counters && settings.counters.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-2">
                {settings.counters.map((stat, idx) => (
                  <AnimatedCounter key={idx} stat={stat} />
                ))}
              </div>
            )}
          </Reveal>

          <Reveal className={settings.aboutPhotoUrl ? 'lg:col-span-5 space-y-5' : 'lg:col-span-4 space-y-5'}>
            {settings.aboutPhotoUrl && (
              <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-2 overflow-hidden">
                <img
                  src={settings.aboutPhotoUrl}
                  alt={settings.fullName}
                  className="w-full h-64 object-cover rounded-lg"
                />
              </div>
            )}

            {settings.quickFacts && settings.quickFacts.length > 0 && (
              <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] divide-y divide-[var(--border)]">
                {settings.quickFacts.map((fact, idx) => (
                  <div key={idx} className="px-5 py-3.5 flex items-center justify-between gap-4">
                    <span className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--text-soft)]">
                      {fact.label}
                    </span>
                    <span className="text-sm font-medium text-[var(--text)] text-right">
                      {fact.value}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
