import { ArrowUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DynamicIcon } from '../../lib/icons';

export function Footer({ settings, socials }) {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="border-t border-[var(--border)] mt-12">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left space-y-1">
          <p className="font-heading font-semibold text-sm">{settings.fullName}</p>
          <p className="text-xs text-[var(--text-soft)]">{settings.footerText}</p>
          <p className="font-mono-code text-[11px] text-[var(--text-soft)]">
            © {new Date().getFullYear()} {settings.fullName} ·{' '}
            <Link to="/admin" className="hover:text-[var(--accent)] transition-colors">
              /admin
            </Link>
          </p>
        </div>

        <div className="flex items-center gap-2">
          {socials.map((s) => (
            <a
              key={s.id}
              href={s.url}
              target="_blank"
              rel="noreferrer"
              aria-label={s.platform}
              className="p-2 rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--border-hover)] transition-colors"
            >
              <DynamicIcon name={s.icon} className="w-4 h-4" />
            </a>
          ))}
          <button
            onClick={scrollTop}
            aria-label="Back to top"
            className="p-2 rounded-md bg-[var(--text)] text-[var(--bg)] hover:opacity-90 transition-opacity ml-2"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
