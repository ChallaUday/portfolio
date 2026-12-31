import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LayoutDashboard, User, Share2, Code2, Briefcase, FolderKanban, Layers, GraduationCap, Award, Trophy, Quote, FileText, Palette, Mail, ExternalLink, LogOut, Menu, X, Sun, Moon, } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '../../contexts/AuthContext';
import { useThemeMode } from '../../contexts/ThemeContext';
const NAV_ITEMS = [
    { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
    { to: '/admin/profile', label: 'Profile & Resume', icon: User },
    { to: '/admin/socials', label: 'Social Links', icon: Share2 },
    { to: '/admin/skills', label: 'Skills', icon: Code2 },
    { to: '/admin/experiences', label: 'Experience', icon: Briefcase },
    { to: '/admin/projects', label: 'Projects', icon: FolderKanban },
    { to: '/admin/services', label: 'Services', icon: Layers },
    { to: '/admin/educations', label: 'Education', icon: GraduationCap },
    { to: '/admin/certifications', label: 'Certifications', icon: Award },
    { to: '/admin/achievements', label: 'Achievements', icon: Trophy },
    { to: '/admin/testimonials', label: 'Testimonials', icon: Quote },
    { to: '/admin/blogs', label: 'Blog Posts', icon: FileText },
    { to: '/admin/messages', label: 'Messages', icon: Mail },
    { to: '/admin/theme', label: 'Theme & SEO', icon: Palette },
];
export function AdminLayout() {
    const { user, logout } = useAuth();
    const { mode, toggleMode } = useThemeMode();
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const handleLogout = async () => {
        await logout();
        toast.success('Signed out');
        navigate('/admin/login');
    };
    return (<div className="min-h-screen flex bg-[var(--bg)] text-[var(--text)]">
      {/* Mobile backdrop */}
      {sidebarOpen && (<div className="fixed inset-0 z-30 bg-black/60 lg:hidden" onClick={() => setSidebarOpen(false)}/>)}

      {/* Sidebar */}
      <aside className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-64 glass-strong border-r border-[var(--border)] flex flex-col transition-transform duration-200 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="p-5 border-b border-[var(--border)] flex items-center justify-between">
          <div>
            <p className="font-heading font-bold text-lg tracking-tight">Portfolio CMS</p>
            <p className="text-xs text-[var(--text-soft)] truncate max-w-[170px]">{user?.email}</p>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden p-1.5 rounded-lg hover:bg-white/10" aria-label="Close sidebar">
            <X className="w-5 h-5"/>
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (<NavLink key={to} to={to} end={end} onClick={() => setSidebarOpen(false)} className={({ isActive }) => `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${isActive
                ? 'bg-[rgba(var(--accent-rgb)/0.16)] accent-text border border-[rgba(var(--accent-rgb)/0.3)]'
                : 'text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-white/5'}`}>
              <Icon className="w-4 h-4 shrink-0"/>
              {label}
            </NavLink>))}
        </nav>

        <div className="p-3 border-t border-[var(--border)] space-y-1">
          <a href="/" target="_blank" rel="noreferrer" className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-white/5 transition-colors">
            <ExternalLink className="w-4 h-4"/>
            Live Preview
          </a>
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-rose-400 hover:bg-rose-500/10 transition-colors">
            <LogOut className="w-4 h-4"/>
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-20 glass border-b border-[var(--border)] px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-xl hover:bg-white/10" aria-label="Open menu">
              <Menu className="w-5 h-5"/>
            </button>
            <span className="text-sm text-[var(--text-muted)] hidden sm:inline">
              Everything you update here publishes immediately to your live portfolio.
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={toggleMode} className="p-2 rounded-xl border border-[var(--border)] hover:bg-white/10 transition-colors" aria-label="Toggle theme">
              {mode === 'dark' ? <Sun className="w-4 h-4"/> : <Moon className="w-4 h-4"/>}
            </button>
            <a href="/" target="_blank" rel="noreferrer" className="px-3.5 py-2 rounded-xl text-xs font-semibold accent-bg text-slate-950 hover:opacity-90 flex items-center gap-1.5">
              View Site
              <ExternalLink className="w-3.5 h-3.5"/>
            </a>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>);
}
