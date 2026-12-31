import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Github } from 'lucide-react';
import { Reveal, SectionHeader } from '../effects/Reveal';

function ProjectCard({ project }) {
  return (
    <article className="group rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] overflow-hidden flex flex-col h-full transition-all duration-200 hover:border-[var(--border-hover)] hover:-translate-y-0.5">
      <Link to={`/projects/${project.slug}`} className="block relative aspect-[16/10] overflow-hidden bg-[var(--bg)] border-b border-[var(--border)]">
        {project.thumbnailUrl ? (
          <img
            src={project.thumbnailUrl}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-grid-pattern">
            <span className="font-mono-code text-xs uppercase tracking-widest text-[var(--text-soft)]">
              {project.title}
            </span>
          </div>
        )}
      </Link>

      <div className="p-5 sm:p-6 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--text-soft)]">
            {project.category}
          </span>
          <div className="flex items-center gap-1.5">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="p-1.5 rounded-md text-[var(--text-soft)] hover:text-[var(--text)] hover:bg-white/5 transition-colors"
                aria-label="GitHub Repository"
              >
                <Github className="w-3.5 h-3.5" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="p-1.5 rounded-md text-[var(--text-soft)] hover:text-[var(--text)] hover:bg-white/5 transition-colors"
                aria-label="Live Demo"
              >
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>

        <Link to={`/projects/${project.slug}`}>
          <h3 className="text-lg font-semibold tracking-tight group-hover:text-[var(--accent)] transition-colors">
            {project.title}
          </h3>
        </Link>

        <p className="text-sm text-[var(--text-muted)] mt-2 leading-relaxed line-clamp-2 flex-1">
          {project.shortDesc}
        </p>

        {project.techStack && project.techStack.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-[var(--border)]">
            {project.techStack.slice(0, 4).map((tech) => (
              <span key={tech} className="font-mono-code text-[11px] text-[var(--text-soft)]">
                {tech}
              </span>
            ))}
          </div>
        )}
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
    <section id="projects" className="py-24 border-t border-[var(--border)]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <Reveal>
          <SectionHeader
            eyebrow="04 // Selected Work"
            title="Projects"
            subtitle="Detailed case studies covering architecture, trade-offs, and shipped outcomes."
          />
        </Reveal>

        {categories.length > 2 && (
          <div className="flex flex-wrap gap-1.5 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-1.5 rounded-md font-mono-code text-xs transition-colors border ${
                  filter === cat
                    ? 'bg-[var(--text)] text-[var(--bg)] border-transparent font-medium'
                    : 'border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--border-hover)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.04} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
