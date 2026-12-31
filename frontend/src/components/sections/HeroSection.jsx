import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Download, Sparkles } from 'lucide-react';
import { DynamicIcon } from '../../lib/icons';
import { MagneticButton } from '../ui/MagneticButton';
import { api } from '../../lib/api';
function useTypingEffect(words) {
    const safeWords = words.length ? words : ['Developer'];
    const [index, setIndex] = useState(0);
    const [sub, setSub] = useState('');
    const [deleting, setDeleting] = useState(false);
    useEffect(() => {
        const current = safeWords[index % safeWords.length];
        const timeout = setTimeout(() => {
            if (!deleting) {
                setSub(current.slice(0, sub.length + 1));
                if (sub.length + 1 === current.length) {
                    setTimeout(() => setDeleting(true), 1500);
                }
            }
            else {
                setSub(current.slice(0, sub.length - 1));
                if (sub.length === 0) {
                    setDeleting(false);
                    setIndex((i) => (i + 1) % safeWords.length);
                }
            }
        }, deleting ? 45 : 85);
        return () => clearTimeout(timeout);
    }, [sub, deleting, index, safeWords.join('|')]);
    return sub;
}
export function HeroSection({ settings, socials, hasProjects, }) {
    const typedRole = useTypingEffect(settings.roles);
    const handleResumeDownload = () => {
        api.post('/public/track', { type: 'RESUME_DOWNLOAD', path: '/' }).catch(() => { });
    };
    return (<section id="hero" className="min-h-[92vh] pt-32 pb-20 flex items-center">
      <div className="max-w-6xl mx-auto px-4 w-full grid lg:grid-cols-12 gap-12 items-center">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }} className="lg:col-span-7 space-y-6">
          {settings.openToWork && (<div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass text-xs font-medium border-[rgba(var(--accent-rgb)/0.35)]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"/>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"/>
              </span>
              {settings.openToWorkText || 'Open to work'}
            </div>)}

          <div className="space-y-2">
            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.08]">
              Hi, I&apos;m <span className="gradient-text">{settings.fullName}</span>
            </h1>
            <p className="font-mono-code text-lg sm:text-2xl accent-text min-h-[2rem]">
              {typedRole}
              <span className="inline-block w-0.5 h-6 bg-[var(--accent)] ml-1 animate-pulse align-middle"/>
            </p>
          </div>

          <p className="text-base sm:text-lg text-[var(--text-muted)] max-w-xl leading-relaxed">
            {settings.heroTagline}
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <a href={hasProjects ? '#projects' : '#contact'}>
              <MagneticButton className="px-6 py-3 rounded-xl accent-bg text-slate-950 font-semibold text-sm flex items-center gap-2 accent-glow hover:opacity-90 transition-opacity">
                {settings.heroCtaPrimary || 'View Projects'}
                <ArrowDownRight className="w-4 h-4"/>
              </MagneticButton>
            </a>

            {settings.resumeUrl ? (<a href={settings.resumeUrl} target="_blank" rel="noreferrer" onClick={handleResumeDownload}>
                <MagneticButton className="px-6 py-3 rounded-xl glass font-semibold text-sm flex items-center gap-2 hover:border-[var(--accent)] transition-colors">
                  <Download className="w-4 h-4 accent-text"/>
                  {settings.heroCtaSecondary || 'Download Resume'}
                </MagneticButton>
              </a>) : (<a href="#contact">
                <MagneticButton className="px-6 py-3 rounded-xl glass font-semibold text-sm flex items-center gap-2 hover:border-[var(--accent)] transition-colors">
                  <Sparkles className="w-4 h-4 accent-text"/>
                  Get in Touch
                </MagneticButton>
              </a>)}
          </div>

          {socials.length > 0 && (<div className="flex items-center gap-3 pt-3">
              {socials.map((s) => (<a key={s.id} href={s.url} target="_blank" rel="noreferrer" aria-label={s.platform} className="p-2.5 rounded-xl glass text-[var(--text-muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors">
                  <DynamicIcon name={s.icon} className="w-4 h-4"/>
                </a>))}
            </div>)}
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }} className="lg:col-span-5 flex justify-center">
          <div className="relative w-64 h-64 sm:w-80 sm:h-80">
            <div className="absolute -inset-4 rounded-[2.5rem] bg-[rgba(var(--accent-rgb)/0.18)] blur-2xl"/>
            <div className="relative w-full h-full rounded-[2rem] glass-strong p-3 overflow-hidden accent-glow">
              {settings.photoUrl ? (<img src={settings.photoUrl} alt={settings.fullName} className="w-full h-full object-cover rounded-[1.5rem]"/>) : (<div className="w-full h-full rounded-[1.5rem] bg-gradient-to-br from-[rgba(var(--accent-rgb)/0.18)] to-indigo-500/20 flex flex-col items-center justify-center text-center p-6">
                  <span className="font-heading text-6xl font-bold gradient-text">{settings.initials}</span>
                  <span className="text-xs text-[var(--text-soft)] mt-3">Upload your photo in /admin</span>
                </div>)}
            </div>
          </div>
        </motion.div>
      </div>
    </section>);
}
