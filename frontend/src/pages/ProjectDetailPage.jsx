import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, ArrowUpRight, Github, Loader2 } from 'lucide-react';
import { api } from '../lib/api';
import { AuroraBackground } from '../components/effects/AuroraBackground';
import { GlassCard } from '../components/ui/GlassCard';

export function ProjectDetailPage() {
  const { slug } = useParams();
  const { data: project, isLoading, isError } = useQuery({
    queryKey: ['project', slug],
    queryFn: async () => (await api.get(`/public/projects/${slug}`)).data,
    enabled: Boolean(slug),
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-7 h-7 animate-spin accent-text" />
      </div>
    );
  }

  if (isError || !project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center space-y-4">
        <h1 className="text-2xl font-bold">Project not found</h1>
        <Link to="/" className="accent-text text-sm hover:underline flex items-center gap-1">
          <ArrowLeft className="w-4 h-4" /> Back to portfolio
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-10 sm:py-16 px-4 sm:px-6 relative">
      <AuroraBackground />
      <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8">
        <Link to="/#projects" className="inline-flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-[var(--accent)]">
          <ArrowLeft className="w-4 h-4" /> Back to Projects
        </Link>

        <div className="space-y-3 sm:space-y-4">
          <span className="inline-block font-mono-code text-xs uppercase tracking-widest accent-text font-medium">
            {project.category}
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--text)] leading-tight">
            {project.title}
          </h1>
          <p className="text-base sm:text-lg text-[var(--text-muted)] leading-relaxed">{project.shortDesc}</p>

          <div className="flex flex-wrap gap-3 pt-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 rounded-xl accent-bg text-white text-sm font-semibold inline-flex items-center gap-2 shadow-sm hover:opacity-95"
              >
                Live Demo <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)] text-sm font-semibold inline-flex items-center gap-2 hover:border-[var(--accent)]"
              >
                <Github className="w-4 h-4" /> Source Code
              </a>
            )}
          </div>
        </div>

        {project.thumbnailUrl && (
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-1.5 sm:p-2 shadow-lg overflow-hidden">
            <div className="w-full aspect-video rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800">
              <img
                src={project.thumbnailUrl}
                alt={project.title}
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        )}

        {project.techStack.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="font-mono-code text-xs px-3 py-1 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-muted)]"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        <div className="grid gap-4 sm:gap-5">
          {project.problem && (
            <GlassCard className="p-5 sm:p-6">
              <h2 className="text-lg sm:text-xl font-semibold mb-2">The Problem</h2>
              <p className="text-sm sm:text-base text-[var(--text-muted)] whitespace-pre-line leading-relaxed">{project.problem}</p>
            </GlassCard>
          )}
          {project.solution && (
            <GlassCard className="p-5 sm:p-6">
              <h2 className="text-lg sm:text-xl font-semibold mb-2">The Solution</h2>
              <p className="text-sm sm:text-base text-[var(--text-muted)] whitespace-pre-line leading-relaxed">{project.solution}</p>
            </GlassCard>
          )}
          {project.myRole && (
            <GlassCard className="p-5 sm:p-6">
              <h2 className="text-lg sm:text-xl font-semibold mb-2">My Role</h2>
              <p className="text-sm sm:text-base text-[var(--text-muted)] whitespace-pre-line leading-relaxed">{project.myRole}</p>
            </GlassCard>
          )}
        </div>

        {project.screenshots.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold">Screenshots</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.screenshots.map((url, idx) => (
                <div key={idx} className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-1.5 overflow-hidden">
                  <div className="w-full aspect-video rounded-lg overflow-hidden">
                    <img
                      src={url}
                      alt={`${project.title} screenshot ${idx + 1}`}
                      loading="lazy"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
