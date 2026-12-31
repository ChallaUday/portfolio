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
    <section className="py-16 border-t border-[var(--border)]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <Reveal>
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="space-y-3 max-w-xl">
              {settings.openToWork && (
                <span className="inline-flex items-center gap-2 font-mono-code text-[11px] uppercase tracking-wider text-emerald-500 dark:text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  {settings.openToWorkText || 'Available for opportunities'}
                </span>
              )}
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text)]">
                Let&apos;s build something dependable together.
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
                Looking for a developer to join your team, ship a product, or clean up a frontend/backend architecture? Reach out directly.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="#contact"
                className="px-5 py-2.5 rounded-lg bg-[var(--text)] text-[var(--bg)] text-sm font-medium inline-flex items-center gap-2 hover:opacity-90 transition-opacity"
              >
                Send a message
                <ArrowUpRight className="w-4 h-4" />
              </a>
              {settings.email && (
                <button
                  type="button"
                  onClick={copyEmail}
                  className="px-4 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] text-sm font-mono-code inline-flex items-center gap-2 hover:border-[var(--border-hover)] transition-colors"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-[var(--text-soft)]" />}
                  {copied ? 'Copied' : 'Copy email'}
                </button>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
