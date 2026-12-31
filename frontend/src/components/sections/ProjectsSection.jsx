import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Github } from 'lucide-react';
import { Reveal, SectionHeader } from '../effects/Reveal';
function TiltProjectCard({ project }) {
    const ref = useRef(null);
    const [transform, setTransform] = useState('');
    const handleMove = (e) => {
        if (document.body.classList.contains('animations-off') || !ref.current)
            return;
        const rect = ref.current.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        setTransform(`perspective(900px) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) scale3d(1.015,1.015,1.015)`);
    };
    return (<div ref={ref} onMouseMove={handleMove} onMouseLeave={() => setTransform('')} style={{ transform, transition: transform ? 'transform 0.08s ease-out' : 'transform 0.35s ease' }} className="glass rounded-2xl overflow-hidden flex flex-col h-full hover:border-[rgba(var(--accent-rgb)/0.45)] group">
      <Link to={`/projects/${project.slug}`} className="block relative h-48 overflow-hidden bg-white/5">
        {project.thumbnailUrl ? (<img src={project.thumbnailUrl} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>) : (<div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[rgba(var(--accent-rgb)/0.14)] to-indigo-500/15">
            <span className="font-heading text-2xl font-bold opacity-50">{project.title}</span>
          </div>)}
        <span className="absolute top-3 left-3 text-[10px] font-mono-code uppercase tracking-wider px-2.5 py-1 rounded-full bg-black/60 text-white backdrop-blur-sm">
          {project.category}
        </span>
      </Link>

      <div className="p-5 flex-1 flex flex-col">
        <Link to={`/projects/${project.slug}`}>
          <h3 className="text-lg font-semibold group-hover:text-[var(--accent)] transition-colors">
            {project.title}
          </h3>
        </Link>
        <p className="text-sm text-[var(--text-muted)] mt-2 line-clamp-2 flex-1">{project.shortDesc}</p>

        {project.techStack.length > 0 && (<div className="flex flex-wrap gap-1.5 mt-4">
            {project.techStack.slice(0, 4).map((tech) => (<span key={tech} className="font-mono-code text-[11px] px-2.5 py-1 rounded-lg bg-white/5 border border-[var(--border)] text-[var(--text-muted)]">
                {tech}
              </span>))}
          </div>)}

        <div className="flex items-center justify-between pt-4 mt-4 border-t border-[var(--border)]">
          <Link to={`/projects/${project.slug}`} className="text-xs font-semibold accent-text hover:underline flex items-center gap-1">
            Case Study <ArrowUpRight className="w-3.5 h-3.5"/>
          </Link>
          <div className="flex items-center gap-2">
            {project.githubUrl && (<a href={project.githubUrl} target="_blank" rel="noreferrer" className="p-1.5 rounded-lg hover:bg-white/10 text-[var(--text-muted)] hover:text-[var(--text)]" aria-label="GitHub Repository">
                <Github className="w-4 h-4"/>
              </a>)}
            {project.liveUrl && (<a href={project.liveUrl} target="_blank" rel="noreferrer" className="p-1.5 rounded-lg hover:bg-white/10 text-[var(--text-muted)] hover:text-[var(--text)]" aria-label="Live Demo">
                <ArrowUpRight className="w-4 h-4"/>
              </a>)}
          </div>
        </div>
      </div>
    </div>);
}
export function ProjectsSection({ projects }) {
    const [filter, setFilter] = useState('All');
    if (!projects.length)
        return null;
    const categories = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];
    const visible = filter === 'All' ? projects : projects.filter((p) => p.category === filter);
    return (<section id="projects" className="py-20">
      <div className="max-w-6xl mx-auto px-4">
        <Reveal>
          <SectionHeader eyebrow="04 // Projects" title="Selected Work" subtitle="Explore case studies with problem statements, architecture decisions, and live links."/>
        </Reveal>

        {categories.length > 2 && (<div className="flex flex-wrap gap-2 mb-8">
            {categories.map((cat) => (<button key={cat} onClick={() => setFilter(cat)} className={`px-4 py-1.5 rounded-xl text-xs font-semibold transition-all ${filter === cat
                    ? 'accent-bg text-slate-950'
                    : 'glass text-[var(--text-muted)] hover:text-[var(--text)]'}`}>
                {cat}
              </button>))}
          </div>)}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((project, idx) => (<Reveal key={project.id} delay={idx * 0.05} className="h-full">
              <TiltProjectCard project={project}/>
            </Reveal>))}
        </div>
      </div>
    </section>);
}
