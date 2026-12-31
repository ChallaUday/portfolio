import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { Eye, Download, Mail, FolderKanban, FileText, Code2, Briefcase, ArrowRight, Loader2 } from 'lucide-react';
import { api } from '../../lib/api';
import { GlassCard } from '../../components/ui/GlassCard';
export function DashboardPage() {
    const { data, isLoading } = useQuery({
        queryKey: ['admin-dashboard'],
        queryFn: async () => (await api.get('/admin/dashboard')).data,
    });
    if (isLoading) {
        return (<div className="py-24 flex justify-center">
        <Loader2 className="w-7 h-7 animate-spin accent-text"/>
      </div>);
    }
    const stats = data?.stats;
    const statCards = [
        { label: 'Total Visitors', value: stats?.visits ?? 0, icon: Eye, color: 'text-cyan-400 bg-cyan-500/15' },
        { label: 'Resume Downloads', value: stats?.resumeDownloads ?? 0, icon: Download, color: 'text-indigo-400 bg-indigo-500/15' },
        { label: 'Unread Messages', value: stats?.unreadMessages ?? 0, icon: Mail, color: 'text-emerald-400 bg-emerald-500/15' },
        { label: 'Projects', value: stats?.projectsCount ?? 0, icon: FolderKanban, color: 'text-violet-400 bg-violet-500/15' },
        { label: 'Blog Posts', value: stats?.blogsCount ?? 0, icon: FileText, color: 'text-amber-400 bg-amber-500/15' },
        { label: 'Skills', value: stats?.skillsCount ?? 0, icon: Code2, color: 'text-rose-400 bg-rose-500/15' },
        { label: 'Experiences', value: stats?.experiencesCount ?? 0, icon: Briefcase, color: 'text-sky-400 bg-sky-500/15' },
        { label: 'Total Messages', value: stats?.totalMessages ?? 0, icon: Mail, color: 'text-slate-300 bg-white/10' },
    ];
    return (<div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-sm text-[var(--text-muted)] mt-1">
          Overview of your portfolio performance, content, and incoming messages.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map(({ label, value, icon: Icon, color }) => (<GlassCard key={label} className="p-5">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${color}`}>
                <Icon className="w-4 h-4"/>
              </div>
            </div>
            <p className="text-3xl font-bold font-heading">{value}</p>
            <p className="text-xs text-[var(--text-muted)] mt-1">{label}</p>
          </GlassCard>))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <GlassCard className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Recent Messages</h2>
            <Link to="/admin/messages" className="text-xs accent-text hover:underline flex items-center gap-1">
              View inbox <ArrowRight className="w-3.5 h-3.5"/>
            </Link>
          </div>
          {!data?.recentMessages.length ? (<p className="text-sm text-[var(--text-soft)] py-8 text-center">No messages yet.</p>) : (<div className="space-y-3">
              {data.recentMessages.map((msg) => (<Link key={msg.id} to="/admin/messages" className="block p-3.5 rounded-xl border border-[var(--border)] hover:border-[rgba(var(--accent-rgb)/0.4)] transition-colors">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-sm flex items-center gap-2">
                      {!msg.isRead && <span className="w-2 h-2 rounded-full accent-bg"/>}
                      {msg.name}
                    </span>
                    <span className="text-xs text-[var(--text-soft)]">
                      {new Date(msg.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-muted)] truncate mt-1">{msg.subject || msg.message}</p>
                </Link>))}
            </div>)}
        </GlassCard>

        <GlassCard className="p-6">
          <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
            { label: 'Edit Profile & Resume', to: '/admin/profile' },
            { label: 'Add a Project', to: '/admin/projects' },
            { label: 'Manage Skills', to: '/admin/skills' },
            { label: 'Write a Blog Post', to: '/admin/blogs' },
            { label: 'Customize Theme & SEO', to: '/admin/theme' },
            { label: 'Add Social Links', to: '/admin/socials' },
        ].map((item) => (<Link key={item.to} to={item.to} className="p-3.5 rounded-xl border border-[var(--border)] hover:border-[rgba(var(--accent-rgb)/0.4)] hover:bg-white/5 text-sm font-medium flex items-center justify-between transition-colors">
                {item.label}
                <ArrowRight className="w-4 h-4 accent-text"/>
              </Link>))}
          </div>
          <p className="text-xs text-[var(--text-soft)] mt-5">
            Tip: Empty sections automatically stay hidden on the public site until you add visible items.
          </p>
        </GlassCard>
      </div>
    </div>);
}
