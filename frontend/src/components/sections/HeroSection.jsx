import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Download, MapPin, Sparkles, Terminal } from 'lucide-react';
import { DynamicIcon } from '../../lib/icons';
import { api } from '../../lib/api';

function useTypingEffect(words) {
  const safeWords = words && words.length ? words : ['Full Stack Developer'];
  const [index, setIndex] = useState(0);
  const [sub, setSub] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = safeWords[index % safeWords.length];
    const timeout = setTimeout(
      () => {
        if (!deleting) {
          setSub(current.slice(0, sub.length + 1));
          if (sub.length + 1 === current.length) setTimeout(() => setDeleting(true), 1600);
        } else {
          setSub(current.slice(0, sub.length - 1));
          if (sub.length === 0) {
            setDeleting(false);
            setIndex((i) => (i + 1) % safeWords.length);
          }
        }
      },
      deleting ? 40 : 75
    );
    return () => clearTimeout(timeout);
  }, [sub, deleting, index, safeWords.join('|')]);

  return sub;
}

export function HeroSection({ settings, socials, hasProjects }) {
  const typedRole = useTypingEffect(settings.roles);

  const handleResumeDownload = () => {
    api.post('/public/track', { type: 'RESUME_DOWNLOAD', path: '/' }).catch(() => {});
  };

  return (
    <section id="hero" className="pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 grid lg:grid-cols-12 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 space-y-6"
        >
          <div className="flex flex-wrap items-center gap-3">
            {settings.openToWork && (
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-semibold shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                {settings.openToWorkText || 'Open to work'}
              </span>
            )}
            {settings.location && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--bg-elevated)] border border-[var(--border)] text-xs font-medium text-[var(--text-muted)] shadow-sm">
                <MapPin className="w-3.5 h-3.5 accent-text" />
                {settings.location}
              </span>
            )}
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl sm:text-6xl font-bold tracking-[-0.035em] leading-[1.06] text-[var(--text)]">
              Hi, I&apos;m{' '}
              <span className="accent-text">{settings.fullName}</span>
            </h1>
            <p className="font-mono-code text-lg sm:text-xl font-medium text-[var(--text-muted)] min-h-[2rem] flex items-center gap-2">
              <Sparkles className="w-4 h-4 accent-text shrink-0" />
              <span>{typedRole}</span>
              <span className="inline-block w-[2px] h-5 accent-bg animate-pulse" />
            </p>
          </div>

          <p className="text-base sm:text-lg text-[var(--text-muted)] max-w-[54ch] leading-[1.75]">
            {settings.heroTagline}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={hasProjects ? '#projects' : '#contact'}
              className="px-6 py-3 rounded-xl accent-bg text-white font-semibold text-sm flex items-center gap-2 shadow-lg accent-glow hover:opacity-95 transition-opacity"
            >
              {settings.heroCtaPrimary || 'View Projects'}
              <ArrowUpRight className="w-4 h-4" />
            </a>

            {settings.resumeUrl ? (
              <a
                href={settings.resumeUrl}
                target="_blank"
                rel="noreferrer"
                onClick={handleResumeDownload}
                className="px-6 py-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)] text-[var(--text)] font-semibold text-sm flex items-center gap-2 shadow-sm hover:border-[var(--accent)] transition-colors"
              >
                <Download className="w-4 h-4 accent-text" />
                {settings.heroCtaSecondary || 'Download Resume'}
              </a>
            ) : (
              <a
                href="#contact"
                className="px-6 py-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)] text-[var(--text)] font-semibold text-sm flex items-center gap-2 shadow-sm hover:border-[var(--accent)] transition-colors"
              >
                Get in touch
              </a>
            )}
          </div>

          {socials.length > 0 && (
            <div className="flex items-center gap-2 pt-3">
              {socials.map((s) => (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.platform}
                  className="p-2.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)] text-[var(--text-muted)] hover:accent-text hover:border-[var(--accent)] shadow-sm transition-colors"
                >
                  <DynamicIcon name={s.icon} className="w-4 h-4" />
                </a>
              ))}
            </div>
          )}
        </motion.div>

        {/* Right visual card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          {settings.photoUrl ? (
            <div className="rounded-3xl bg-[var(--bg-elevated)] border border-[var(--border)] p-3 shadow-2xl max-w-sm lg:ml-auto">
              <div className="aspect-[4/4.4] rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img src={settings.photoUrl} alt={settings.fullName} className="w-full h-full object-cover" />
              </div>
              <div className="flex items-center justify-between px-2 pt-3 pb-1 text-xs font-mono-code text-[var(--text-soft)]">
                <span className="font-semibold text-[var(--text)]">{settings.initials}</span>
                <span>{settings.location}</span>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl bg-slate-900 text-slate-100 border border-slate-800 overflow-hidden shadow-2xl">
              <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800 bg-slate-950/60">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-rose-400" />
                  <span className="w-3 h-3 rounded-full bg-amber-400" />
                  <span className="w-3 h-3 rounded-full bg-emerald-400" />
                </div>
                <span className="font-mono-code text-[11px] text-slate-400 flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5" />
                  developer.config.js
                </span>
                <span className="w-10" />
              </div>

              <pre className="p-6 font-mono-code text-[13px] leading-[1.8] overflow-x-auto">
                <code>
                  <span className="text-indigo-300">export const</span>{' '}
                  <span className="text-sky-300">developer</span> = {'{'}{'\n'}
                  {'  '}name: <span className="text-emerald-300">&quot;{settings.fullName}&quot;</span>,{'\n'}
                  {'  '}role: <span className="text-emerald-300">&quot;{(settings.roles && settings.roles[0]) || 'Full Stack'}&quot;</span>,{'\n'}
                  {'  '}location: <span className="text-emerald-300">&quot;{settings.location || 'Remote'}&quot;</span>,{'\n'}
                  {'  '}available: <span className="text-amber-300">{String(Boolean(settings.openToWork))}</span>,{'\n'}
                  {'  '}stack: [<span className="text-emerald-300">&quot;React.js&quot;</span>, <span className="text-emerald-300">&quot;Spring Boot&quot;</span>, <span className="text-emerald-300">&quot;Node.js&quot;</span>, <span className="text-emerald-300">&quot;Python&quot;</span>],{'\n'}
                  {'}'};
                </code>
              </pre>

              <div className="px-6 py-3 border-t border-slate-800 bg-slate-950/40 flex items-center justify-between text-[11px] font-mono-code text-slate-400">
                <span>Live from PostgreSQL</span>
                <span className="text-emerald-400">● ready</span>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
