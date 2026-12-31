import { Compass, Blocks, Code2, Rocket } from 'lucide-react';
import { Reveal, SectionHeader } from '../effects/Reveal';

const STEPS = [
  {
    step: '01',
    title: 'Discover & Scope',
    desc: 'Clarify user needs, edge cases, and technical constraints before writing code.',
    icon: Compass,
  },
  {
    step: '02',
    title: 'System Design',
    desc: 'Plan clean API contracts, database schemas, and modular component boundaries.',
    icon: Blocks,
  },
  {
    step: '03',
    title: 'Build & Polish',
    desc: 'Ship accessible, responsive interfaces paired with validated, secure backend APIs.',
    icon: Code2,
  },
  {
    step: '04',
    title: 'Ship & Iterate',
    desc: 'Measure performance, monitor errors, and refine based on real usage feedback.',
    icon: Rocket,
  },
];

export function ProcessSection() {
  return (
    <section id="process" className="py-24 border-t border-[var(--border)]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <Reveal>
          <SectionHeader
            eyebrow="Approach"
            title="How I Build"
            subtitle="A practical, architecture-first workflow from initial problem to production release."
          />
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 border border-[var(--border)] rounded-xl overflow-hidden bg-[var(--border)] gap-px">
          {STEPS.map(({ step, title, desc, icon: Icon }, idx) => (
            <Reveal key={step} delay={idx * 0.05} className="bg-[var(--bg-elevated)] p-6 flex flex-col h-full">
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono-code text-xs text-[var(--text-soft)]">{step}</span>
                <div className="w-8 h-8 rounded-md border border-[var(--border)] bg-[var(--bg)] accent-text flex items-center justify-center">
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <h3 className="text-base font-semibold tracking-tight mb-2">{title}</h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">{desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
