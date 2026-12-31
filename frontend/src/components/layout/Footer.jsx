import { useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { DynamicIcon } from '../../lib/icons';

export function Footer({ settings, socials = [], sections = [] }) {
  const [copied, setCopied] = useState(false);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const copyEmail = async () => {
    if (!settings.email) return;
    try {
      await navigator.clipboard.writeText(settings.email);
      setCopied(true);
      toast.success('Email copied');
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error('Copy failed');
    }
  };

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg-elevated)]/70">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 py-14 grid md:grid-cols-12 gap-10">
        {/* Column 1: Brand & Status */}
        <div className="md:col-span-5 space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-md border border-[var(--border)] bg-[var(--bg)] font-mono-code font-semibold text-xs flex items-center justify-center">
              {settings.initials || 'CU'}
            </span>
            <span className="font-heading font-semibold text-base tracking-tight">{settings.fullName}</span>
          </div>

          <p className="text-sm text-[var(--text-muted)] max-w-sm leading-relaxed">
            {settings.heroTagline}
          </p>

          <div className="flex flex-wrap items-center gap-4 text-xs font-mono-code text-[var(--text-soft)]">
            {settings.openToWork && (
              <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                {settings.openToWorkText || 'Open to work'}
              </span>
            )}
            {settings.location && (
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {settings.location}
              </span>
            )}
          </div>
        </div>

        {/* Column 2: Navigation & Social Handles */}
        <div className="md:col-span-4 grid grid-cols-2 gap-6">
          <div>
            <p className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--text-soft)] mb-3">
              Navigation
            </p>
            <ul className="space-y-2 text-sm">
              {sections.slice(0, 6).map((sec) => (
                <li key={sec.id}>
                  <a href={`#${sec.id}`} className="text-[var(--text-muted)] hover:text-[var(--text)] transition-colors">
                    {sec.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--text-soft)] mb-3">
              Socials
            </p>
            {socials.length > 0 ? (
              <ul className="space-y-2 text-sm">
                {socials.map((s) => (
                  <li key={s.id}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-[var(--text-muted)] hover:text-[var(--text)] transition-colors group"
                    >
                      <DynamicIcon name={s.icon} className="w-3.5 h-3.5" />
                      <span>{s.platform}</span>
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-[var(--text-soft)] leading-relaxed">
                Add links in{' '}
                <Link to="/admin/socials" className="accent-text hover:underline">
                  /admin/socials
                </Link>
              </p>
            )}
          </div>
        </div>

        {/* Column 3: Direct Contact */}
        <div className="md:col-span-3 space-y-3">
          <p className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--text-soft)]">
            Direct Contact
          </p>
          {settings.email && (
            <button
              type="button"
              onClick={copyEmail}
              className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] text-left flex items-center justify-between gap-2 hover:border-[var(--border-hover)] transition-colors group"
            >
              <span className="font-mono-code text-xs truncate text-[var(--text-muted)] group-hover:text-[var(--text)]">
                {settings.email}
              </span>
              {copied ? (
                <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-[var(--text-soft)] shrink-0" />
              )}
            </button>
          )}

          {settings.phone && (
            <a
              href={`tel:${settings.phone.replace(/\s+/g, '')}`}
              className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] flex items-center gap-2 text-xs font-mono-code text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--border-hover)] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 accent-text shrink-0" />
              <span>{settings.phone}</span>
            </a>
          )}

          <button
            onClick={scrollTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 text-xs font-mono-code text-[var(--text-muted)] hover:text-[var(--text)] transition-colors pt-1"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            Back to top
          </button>
        </div>
      </div>

      {/* Clean copyright bar */}
      <div className="border-t border-[var(--border)]">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[var(--text-soft)]">
          <p>© {new Date().getFullYear()} {settings.fullName}. {settings.footerText}</p>
          <Link to="/admin" className="font-mono-code text-[11px] hover:text-[var(--accent)] transition-colors">
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
