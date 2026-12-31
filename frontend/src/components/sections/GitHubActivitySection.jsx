import { useQuery } from '@tanstack/react-query';
import { Github, Star, GitFork, ExternalLink } from 'lucide-react';
import { api } from '../../lib/api';
import { Reveal, SectionHeader } from '../effects/Reveal';
import { GlassCard } from '../ui/GlassCard';
export function GitHubActivitySection({ username }) {
    const { data } = useQuery({
        queryKey: ['github-activity', username],
        queryFn: async () => (await api.get('/public/github')).data,
        enabled: Boolean(username?.trim()),
        staleTime: 1000 * 60 * 10,
    });
    if (!username?.trim() || !data?.data)
        return null;
    const { profile, repos } = data.data;
    return (<section id="github" className="py-20">
      <div className="max-w-6xl mx-auto px-4">
        <Reveal>
          <SectionHeader eyebrow="11 // GitHub" title="Open Source Activity"/>
        </Reveal>

        <Reveal>
          <GlassCard className="p-6 flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-4">
              <img src={profile.avatarUrl} alt={profile.login} className="w-14 h-14 rounded-2xl border border-[var(--border)]"/>
              <div>
                <h3 className="font-semibold text-lg">{profile.name || profile.login}</h3>
                <p className="text-xs text-[var(--text-muted)]">@{profile.login} · {profile.publicRepos} public repos · {profile.followers} followers</p>
              </div>
            </div>
            <a href={profile.htmlUrl} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-xl border border-[var(--border)] hover:border-[var(--accent)] text-sm font-medium flex items-center gap-2">
              <Github className="w-4 h-4"/> View Profile
            </a>
          </GlassCard>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {repos.map((repo, idx) => (<Reveal key={repo.id} delay={idx * 0.04}>
              <a href={repo.htmlUrl} target="_blank" rel="noreferrer" className="block h-full group">
                <GlassCard className="p-5 h-full flex flex-col">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-semibold text-sm group-hover:text-[var(--accent)] truncate">{repo.name}</h4>
                    <ExternalLink className="w-3.5 h-3.5 text-[var(--text-soft)] shrink-0"/>
                  </div>
                  <p className="text-xs text-[var(--text-muted)] mt-2 line-clamp-2 flex-1">
                    {repo.description || 'No description provided.'}
                  </p>
                  <div className="flex items-center gap-4 mt-4 text-xs text-[var(--text-soft)] font-mono-code">
                    {repo.language && <span>{repo.language}</span>}
                    <span className="flex items-center gap-1"><Star className="w-3 h-3"/> {repo.stars}</span>
                    <span className="flex items-center gap-1"><GitFork className="w-3 h-3"/> {repo.forks}</span>
                  </div>
                </GlassCard>
              </a>
            </Reveal>))}
        </div>
      </div>
    </section>);
}
