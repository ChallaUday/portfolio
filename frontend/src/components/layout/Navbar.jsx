import { useEffect, useState } from 'react';
import { Sun, Moon, Search, Menu, X } from 'lucide-react';
import { useThemeMode } from '../../contexts/ThemeContext';
import { useActiveSection } from '../../hooks/useActiveSection';

export function Navbar({ initials, fullName, sections, onOpenCommand }) {
  const { mode, toggleMode } = useThemeMode();
  const activeId = useActiveSection(sections.map((s) => s.id));
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? Math.min(100, (window.scrollY / h) * 100) : 0);
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = sections.slice(0, 6);

  return (
    <header className="fixed top-0 inset-x-0 z-40">
      {/* Hairline scroll progress */}
      <div className="h-[1.5px] w-full bg-transparent">
        <div className="h-full accent-bg transition-[width] duration-75" style={{ width: `${progress}%` }} />
      </div>

      <div
        className={`transition-all duration-200 ${
          scrolled
            ? 'bg-[var(--surface-strong)] backdrop-blur-xl border-b border-[var(--border)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a href="#hero" className="flex items-center gap-2.5 shrink-0 group">
            <span className="w-7 h-7 rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] font-mono-code font-semibold text-xs flex items-center justify-center group-hover:border-[var(--accent)] group-hover:text-[var(--accent)] transition-colors">
              {initials || 'YN'}
            </span>
            <span className="font-heading font-semibold text-sm tracking-tight hidden sm:inline truncate max-w-[170px]">
              {fullName}
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-1" aria-label="Primary navigation">
            {navLinks.map((sec) => {
              const active = activeId === sec.id;
              return (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className={`relative px-3 py-1.5 rounded-md text-[13px] font-medium transition-colors ${
                    active ? 'text-[var(--text)]' : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                  }`}
                >
                  {sec.label}
                  {active && (
                    <span className="absolute inset-x-3 -bottom-[17px] h-[1.5px] accent-bg rounded-full" />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={onOpenCommand}
              className="hidden sm:flex items-center gap-2.5 px-2.5 py-1.5 rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] text-xs text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--border-hover)] transition-colors"
              aria-label="Open command menu"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">Search</span>
              <kbd className="font-mono-code text-[10px] px-1.5 py-0.5 rounded bg-black/10 dark:bg-white/[0.06] text-[var(--text-soft)]">
                ⌘K
              </kbd>
            </button>
            <button
              onClick={toggleMode}
              className="p-2 rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--border-hover)] transition-colors"
              aria-label={mode === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {mode === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden p-2 rounded-md border border-[var(--border)] bg-[var(--bg-elevated)]"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[var(--surface-strong)] backdrop-blur-xl border-b border-[var(--border)] px-5 py-3 space-y-1">
          {sections.map((sec) => (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              onClick={() => setMobileOpen(false)}
              className={`block px-3 py-2 rounded-md text-sm font-medium ${
                activeId === sec.id
                  ? 'bg-[rgba(var(--accent-rgb)/0.12)] accent-text'
                  : 'text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-white/5'
              }`}
            >
              {sec.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
