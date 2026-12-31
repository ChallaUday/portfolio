import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Reveal, SectionHeader } from '../effects/Reveal';
import { GlassCard } from '../ui/GlassCard';
export function TestimonialsSection({ items }) {
    const [index, setIndex] = useState(0);
    if (!items.length)
        return null;
    const current = items[index % items.length];
    const prev = () => setIndex((i) => (i - 1 + items.length) % items.length);
    const next = () => setIndex((i) => (i + 1) % items.length);
    return (<section id="testimonials" className="py-20">
      <div className="max-w-4xl mx-auto px-4">
        <Reveal>
          <SectionHeader eyebrow="09 // Testimonials" title="Kind Words"/>
        </Reveal>

        <Reveal>
          <GlassCard className="p-8 sm:p-10 relative">
            <Quote className="w-10 h-10 accent-text opacity-30 mb-4"/>
            <p className="text-lg sm:text-xl leading-relaxed font-medium">“{current.quote}”</p>
            <div className="flex items-center justify-between gap-4 mt-8 pt-6 border-t border-[var(--border)]">
              <div className="flex items-center gap-3">
                {current.avatarUrl ? (<img src={current.avatarUrl} alt={current.name} className="w-11 h-11 rounded-full object-cover"/>) : (<div className="w-11 h-11 rounded-full accent-bg text-slate-950 font-bold flex items-center justify-center text-sm">
                    {current.name.slice(0, 2).toUpperCase()}
                  </div>)}
                <div>
                  <p className="font-semibold text-sm">{current.name}</p>
                  <p className="text-xs text-[var(--text-muted)]">
                    {[current.role, current.company].filter(Boolean).join(' · ')}
                  </p>
                </div>
              </div>

              {items.length > 1 && (<div className="flex items-center gap-2">
                  <button onClick={prev} className="p-2 rounded-xl border border-[var(--border)] hover:bg-white/10" aria-label="Previous testimonial">
                    <ChevronLeft className="w-4 h-4"/>
                  </button>
                  <button onClick={next} className="p-2 rounded-xl border border-[var(--border)] hover:bg-white/10" aria-label="Next testimonial">
                    <ChevronRight className="w-4 h-4"/>
                  </button>
                </div>)}
            </div>
          </GlassCard>
        </Reveal>
      </div>
    </section>);
}
