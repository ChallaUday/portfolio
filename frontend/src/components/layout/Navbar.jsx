import { useEffect, useState } from 'react';
import { Sun, Moon, Search, Menu, X } from 'lucide-react';
import { useThemeMode } from '../../contexts/ThemeContext';
import { useActiveSection } from '../../hooks/useActiveSection';
export function Navbar({ initials, fullName, sections, onOpenCommand }) {
    const { mode, toggleMode } = useThemeMode();
    const activeId = useActiveSection(sections.map((s) => s.id));
    const [progress, setProgress] = useState(0);
    const [mobileOpen, setMobileOpen] = useState(false);
    useEffect(() => {
        const onScroll = () => {
            const h = document.documentElement.scrollHeight - window.innerHeight;
            setProgress(h > 0 ? Math.min(100, (window.scrollY / h) * 100) : 0);
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
        return () => window.removeEventListener('scroll', onScroll);
    }, []);
    const navLinks = sections.slice(0, 6);
    return (<header className="fixed top-0 inset-x-0 z-40">
      {/* Scroll progress bar */}
      <div className="h-[2px] w-full bg-transparent">
        <div className="h-full accent-bg transition-[width] duration-100" style={{ width: `${progress}%` }}/>
      </div>

      <div className="max-w-6xl mx-auto px-4 pt-3">
        <div className="glass-strong rounded-2xl px-4 sm:px-5 h-14 flex items-center justify-between gap-4 shadow-lg">
          <a href="#hero" className="flex items-center gap-2.5 shrink-0">
            <span className="w-8 h-8 rounded-xl accent-bg text-slate-950 font-heading font-bold text-sm flex items-center justify-center">
              {initials || 'YN'}
            </span>
            <span className="font-heading font-semibold text-sm hidden sm:inline truncate max-w-[160px]">
              {fullName}
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-1" aria-label="Primary navigation">
            {navLinks.map((sec) => {
            const active = activeId === sec.id;
            return (<a key={sec.id} href={`#${sec.id}`} className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${active
                    ? 'bg-[rgba(var(--accent-rgb)/0.16)] accent-text'
                    : 'text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-white/5'}`}>
                  {sec.label}
                </a>);
        })}
          </nav>

          <div className="flex items-center gap-2">
            <button onClick={onOpenCommand} className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl border border-[var(--border)] text-xs text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-white/5 transition-colors" aria-label="Open command menu">
              <Search className="w-3.5 h-3.5"/>
              <kbd className="font-mono-code text-[10px]">Ctrl K</kbd>
            </button>
            <button onClick={toggleMode} className="p-2 rounded-xl border border-[var(--border)] hover:bg-white/10 transition-colors" aria-label={mode === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}>
              {mode === 'dark' ? <Sun className="w-4 h-4"/> : <Moon className="w-4 h-4"/>}
            </button>
            <button onClick={() => setMobileOpen((v) => !v)} className="md:hidden p-2 rounded-xl border border-[var(--border)] hover:bg-white/10" aria-label="Toggle navigation menu">
              {mobileOpen ? <X className="w-4 h-4"/> : <Menu className="w-4 h-4"/>}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (<div className="md:hidden mt-2 glass-strong rounded-2xl p-3 space-y-1 shadow-xl">
            {sections.map((sec) => (<a key={sec.id} href={`#${sec.id}`} onClick={() => setMobileOpen(false)} className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium ${activeId === sec.id
                    ? 'bg-[rgba(var(--accent-rgb)/0.16)] accent-text'
                    : 'text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-white/5'}`}>
                {sec.label}
              </a>))}
          </div>)}
      </div>
    </header>);
}
