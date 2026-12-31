import { useState } from 'react';
import { Check, Copy, ArrowUpRight } from 'lucide-react';
import { toast } from 'sonner';
import { Reveal } from '../effects/Reveal';

export function CalloutBanner({ settings }) {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    if (!settings.email) return;
    try {
      await navigator.clipboard.writeText(settings.email);
      setCopied(true);
      toast.success('Email copied to clipboard');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Could not copy email');
    }
  };

  return (
    <section className="py-16">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <Reveal>
          <div className="rounded-3xl bg-slate-900 dark:bg-slate-800/80 text-white p-8 sm:p-12 shadow-2xl flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 relative overflow-hidden">
            <div
              className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full blur-3xl opacity-35"
              style={{ background: 'var(--accent)' }}
            />
            <div className="space-y-3 max-w-xl relative z-10">
              {settings.openToWork && (
                <span className="inline-flex items-center gap-2 font-mono-code text-xs uppercase tracking-wider text-emerald-300">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  {settings.openToWorkText || 'Available for opportunities'}
                </span>
              )}
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
                Let&apos;s build something great together.
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Open to full-time roles, freelance builds, and technical collaborations.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0 relative z-10">
              <a
                href="#contact"
                className="px-6 py-3 rounded-xl accent-bg text-white text-sm font-semibold inline-flex items-center gap-2 shadow-lg hover:opacity-95 transition-opacity"
              >
                Send a message
                <ArrowUpRight className="w-4 h-4" />
              </a>
              {settings.email && (
                <button
                  type="button"
                  onClick={copyEmail}
                  className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-sm font-mono-code inline-flex items-center gap-2 transition-colors"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
                  {copied ? 'Copied!' : 'Copy email'}
                </button>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
