import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Download, MapPin, Terminal } from 'lucide-react';
import { DynamicIcon } from '../../lib/icons';
import { api } from '../../lib/api';

function useTypingEffect(words) {
  const safeWords = words && words.length ? words : ['Software Engineer'];
  const [index, setIndex] = useState(0);
  const [sub, setSub] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = safeWords[index % safeWords.length];
    const timeout = setTimeout(
      () => {
        if (!deleting) {
          setSub(current.slice(0, sub.length + 1));
          if (sub.length + 1 === current.length) {
            setTimeout(() => setDeleting(true), 1600);
          }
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
    <section id="hero" className="pt-36 pb-24 sm:pt-44 sm:pb-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left editorial column */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 space-y-6"
        >
          <div className="flex flex-wrap items-center gap-3">
            {settings.openToWork && (
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/25 bg-emerald-500/10 text-emerald-500 dark:text-emerald-400 font-mono-code text-[11px] font-medium">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
                </span>
                {settings.openToWorkText || 'Open to work'}
              </span>
            )}
            {settings.location && (
              <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-soft)] font-mono-code">
                <MapPin className="w-3 h-3" />
                {settings.location}
              </span>
            )}
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl sm:text-6xl lg:text-[64px] font-bold tracking-[-0.04em] leading-[1.03] text-[var(--text)]">
              {settings.fullName}
            </h1>
            <p className="font-mono-code text-base sm:text-xl text-[var(--text-muted)] min-h-[1.75rem] flex items-center gap-2">
              <span className="accent-text font-semibold">&gt;</span>
              <span>{typedRole}</span>
              <span className="inline-block w-[2px] h-5 bg-[var(--accent)] animate-pulse" />
            </p>
          </div>

          <p className="text-base sm:text-[17px] text-[var(--text-muted)] max-w-[54ch] leading-[1.7]">
            {settings.heroTagline}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={hasProjects ? '#projects' : '#contact'}
              className="px-5 py-2.5 rounded-lg bg-[var(--text)] text-[var(--bg)] font-medium text-sm flex items-center gap-2 hover:opacity-90 transition-opacity"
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
                className="px-5 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] font-medium text-sm flex items-center gap-2 hover:border-[var(--border-hover)] transition-colors"
              >
                <Download className="w-4 h-4 accent-text" />
                {settings.heroCtaSecondary || 'Download Resume'}
              </a>
            ) : (
              <a
                href="#contact"
                className="px-5 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] font-medium text-sm flex items-center gap-2 hover:border-[var(--border-hover)] transition-colors"
              >
                Get in touch
              </a>
            )}
          </div>

          {socials.length > 0 && (
            <div className="flex items-center gap-2 pt-3 border-t border-[var(--border)] max-w-md">
              {socials.map((s) => (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.platform}
                  className="p-2 rounded-md text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-white/5 transition-colors"
                >
                  <DynamicIcon name={s.icon} className="w-4 h-4" />
                </a>
              ))}
            </div>
          )}
        </motion.div>

        {/* Right visual column — portrait OR crisp developer spec card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          {settings.photoUrl ? (
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-2.5 shadow-2xl max-w-sm lg:ml-auto">
              <div className="aspect-[4/4.5] rounded-xl overflow-hidden bg-black/20">
                <img
                  src={settings.photoUrl}
                  alt={settings.fullName}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex items-center justify-between px-2 pt-3 pb-1 text-xs font-mono-code text-[var(--text-soft)]">
                <span>{settings.initials}</span>
                <span>{settings.location}</span>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] overflow-hidden shadow-2xl">
              <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border)] bg-black/[0.18] dark:bg-white/[0.02]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-600/60" />
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-600/60" />
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-600/60" />
                </div>
                <span className="font-mono-code text-[11px] text-[var(--text-soft)] flex items-center gap-1.5">
                  <Terminal className="w-3 h-3" />
                  developer.config.js
                </span>
                <span className="w-8" />
              </div>

              <pre className="p-5 font-mono-code text-[12.5px] leading-[1.75] overflow-x-auto text-[var(--text-muted)]">
                <code>
                  <span className="text-zinc-500">export const</span>{' '}
                  <span className="accent-text">developer</span> = {'{'}{'\n'}
                  {'  '}name:{' '}
                  <span className="text-emerald-400">&quot;{settings.fullName}&quot;</span>,{'\n'}
                  {'  '}focus:{' '}
                  <span className="text-emerald-400">&quot;{(settings.roles && settings.roles[0]) || 'Full Stack'}&quot;</span>,{'\n'}
                  {'  '}location:{' '}
                  <span className="text-emerald-400">&quot;{settings.location || 'Remote'}&quot;</span>,{'\n'}
                  {'  '}available:{' '}
                  <span className="text-amber-400">{String(Boolean(settings.openToWork))}</span>,{'\n'}
                  {'  '}stack: [<span className="text-emerald-400">&quot;React&quot;</span>,{' '}
                  <span className="text-emerald-400">&quot;Node.js&quot;</span>,{' '}
                  <span className="text-emerald-400">&quot;Postgres&quot;</span>],{'\n'}
                  {'}'};
                </code>
              </pre>

              <div className="px-5 py-3 border-t border-[var(--border)] flex items-center justify-between text-[11px] font-mono-code text-[var(--text-soft)]">
                <span>Editable in /admin</span>
                <span className="accent-text">status: ready</span>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
