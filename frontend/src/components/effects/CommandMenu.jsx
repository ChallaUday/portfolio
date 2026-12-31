import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ArrowRight, Sun, Moon, Shield } from 'lucide-react';
import { useThemeMode } from '../../contexts/ThemeContext';
export function CommandMenu({ open, onClose, sections, }) {
    const [query, setQuery] = useState('');
    const navigate = useNavigate();
    const { mode, toggleMode } = useThemeMode();
    useEffect(() => {
        if (!open)
            setQuery('');
    }, [open]);
    useEffect(() => {
        const onKey = (e) => {
            if (e.key === 'Escape' && open)
                onClose();
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [open, onClose]);
    if (!open)
        return null;
    const items = [
        ...sections.map((s) => ({
            id: `sec-${s.id}`,
            label: `Jump to ${s.label}`,
            group: 'Sections',
            action: () => {
                document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth' });
                onClose();
            },
        })),
        {
            id: 'toggle-theme',
            label: `Switch to ${mode === 'dark' ? 'Light' : 'Dark'} mode`,
            group: 'Actions',
            action: () => {
                toggleMode();
                onClose();
            },
        },
        {
            id: 'admin',
            label: 'Open Admin Panel (/admin)',
            group: 'Actions',
            action: () => {
                navigate('/admin');
                onClose();
            },
        },
    ];
    const filtered = items.filter((item) => item.label.toLowerCase().includes(query.toLowerCase()));
    return (<div className="fixed inset-0 z-[80] bg-black/65 backdrop-blur-sm flex items-start justify-center pt-[15vh] px-4" onClick={onClose}>
      <div className="glass-strong rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border)]">
          <Search className="w-4 h-4 text-[var(--text-muted)]"/>
          <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Jump to a section or action..." className="flex-1 bg-transparent text-sm focus:outline-none"/>
          <kbd className="text-[10px] px-2 py-0.5 rounded bg-white/10 text-[var(--text-muted)]">ESC</kbd>
        </div>

        <div className="max-h-72 overflow-y-auto p-2 space-y-1">
          {!filtered.length ? (<p className="text-sm text-[var(--text-soft)] text-center py-6">No matching commands.</p>) : (filtered.map((item) => (<button key={item.id} onClick={item.action} className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm hover:bg-[rgba(var(--accent-rgb)/0.14)] hover:text-[var(--accent)] transition-colors text-left">
                <span className="flex items-center gap-2.5">
                  {item.id === 'toggle-theme' ? (mode === 'dark' ? <Sun className="w-4 h-4"/> : <Moon className="w-4 h-4"/>) : item.id === 'admin' ? (<Shield className="w-4 h-4"/>) : (<ArrowRight className="w-3.5 h-3.5 opacity-60"/>)}
                  {item.label}
                </span>
                <span className="text-[10px] uppercase tracking-wider text-[var(--text-soft)]">{item.group}</span>
              </button>)))}
        </div>
      </div>
    </div>);
}
