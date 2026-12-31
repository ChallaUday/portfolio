import { ArrowUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DynamicIcon } from '../../lib/icons';
export function Footer({ settings, socials }) {
    const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
    return (<footer className="border-t border-[var(--border)] mt-20">
      <div className="max-w-6xl mx-auto px-4 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left">
          <p className="font-heading font-semibold">{settings.fullName}</p>
          <p className="text-xs text-[var(--text-soft)] mt-1">{settings.footerText}</p>
          <p className="text-xs text-[var(--text-soft)] mt-1">
            © {new Date().getFullYear()} {settings.fullName} ·{' '}
            <Link to="/admin" className="hover:text-[var(--accent)] transition-colors">
              Admin
            </Link>
          </p>
        </div>

        <div className="flex items-center gap-3">
          {socials.map((s) => (<a key={s.id} href={s.url} target="_blank" rel="noreferrer" aria-label={s.platform} className="p-2.5 rounded-xl glass hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors">
              <DynamicIcon name={s.icon} className="w-4 h-4"/>
            </a>))}
          <button onClick={scrollTop} aria-label="Back to top" className="p-2.5 rounded-xl accent-bg text-slate-950 hover:opacity-90 transition-opacity ml-2">
            <ArrowUp className="w-4 h-4"/>
          </button>
        </div>
      </div>
    </footer>);
}
