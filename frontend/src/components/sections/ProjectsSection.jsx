import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Github } from 'lucide-react';
import { Reveal, SectionHeader } from '../effects/Reveal';

function ProjectCard({ project }) {
  return (
    <article className="group rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] overflow-hidden flex flex-col h-full min-w-0 shadow-sm transition-all duration-200 hover:border-[var(--accent)]/40 hover:shadow-lg hover:-translate-y-0.5">
      {/* 16:9 responsive frame matches generated images cleanly on all devices */}
      <Link
        to={`/projects/${project.slug}`}
        className="block relative w-full aspect-video overflow-hidden bg-slate-100 dark:bg-slate-800 border-b border-[var(--border)]"
      >
        {project.thumbnailUrl ? (
          <img
            src={project.thumbnailUrl}
            alt={project.title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-grid-pattern px-4 text-center">
            <span className="font-mono-code text-xs uppercase tracking-widest text-[var(--text-soft)]">
              {project.title}
            </span>
          </div>
        )}
      </Link>

      <div className="p-4 sm:p-6 flex-1 flex flex-col min-w-0">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <span className="font-mono-code text-[11px] uppercase tracking-wider accent-text font-medium truncate">
            {project.category}
          </span>
          <div className="flex items-center gap-1 shrink-0">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="p-1.5 rounded-md text-[var(--text-soft)] hover:text-[var(--text)] hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                aria-label="GitHub Repository"
              >
                <Github className="w-4 h-4" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="p-1.5 rounded-md text-[var(--text-soft)] hover:text-[var(--text)] hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                aria-label="Live Demo"
              >
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>

        <Link to={`/projects/${project.slug}`}>
          <h3 className="text-base sm:text-lg font-semibold tracking-tight leading-snug group-hover:text-[var(--accent)] transition-colors">
            {project.title}
          </h3>
        </Link>

        <p className="text-sm text-[var(--text-muted)] mt-2 leading-relaxed line-clamp-3 flex-1">
          {project.shortDesc}
        </p>

        {project.techStack && project.techStack.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-4">
            {project.techStack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="font-mono-code text-[10.5px] px-2 py-0.5 rounded-md border border-[var(--border)] bg-[var(--bg)] text-[var(--text-muted)]"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        <div className="mt-4 pt-3.5 border-t border-[var(--border)] flex items-center justify-between">
          <Link
            to={`/projects/${project.slug}`}
            className="text-xs font-semibold accent-text hover:underline inline-flex items-center gap-1"
          >
            View Case Study
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection({ projects }) {
  const [filter, setFilter] = useState('All');
  if (!projects || !projects.length) return null;

  const categories = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];
  const visible = filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-16 sm:py-24 border-t border-[var(--border)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <Reveal>
          <SectionHeader
            eyebrow="04 // Selected Work"
            title="Projects"
            subtitle="Detailed case studies covering architecture, trade-offs, and shipped outcomes."
          />
        </Reveal>

        {categories.length > 2 && (
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-1.5 rounded-lg font-mono-code text-xs transition-colors border ${
                  filter === cat
                    ? 'accent-bg text-white border-transparent font-medium shadow-sm'
                    : 'bg-[var(--bg-elevated)] border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--border-hover)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {visible.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.04} className="h-full min-w-0">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
