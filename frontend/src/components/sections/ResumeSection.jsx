import { Download, ExternalLink, FileText } from 'lucide-react';
import { api } from '../../lib/api';
import { Reveal, SectionHeader } from '../effects/Reveal';
import { GlassCard } from '../ui/GlassCard';
export function ResumeSection({ settings }) {
    if (!settings.resumeUrl)
        return null;
    const trackDownload = () => {
        api.post('/public/track', { type: 'RESUME_DOWNLOAD', path: '/#resume' }).catch(() => { });
    };
    return (<section id="resume" className="py-20">
      <div className="max-w-5xl mx-auto px-4">
        <Reveal>
          <SectionHeader eyebrow="12 // Resume" title="Preview & Download"/>
        </Reveal>
        <Reveal>
          <GlassCard className="p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[rgba(var(--accent-rgb)/0.14)] accent-text flex items-center justify-center">
                  <FileText className="w-5 h-5"/>
                </div>
                <div>
                  <p className="font-semibold text-sm">{settings.fullName} — Resume</p>
                  {settings.resumeUpdatedAt && (<p className="text-xs text-[var(--text-soft)]">
                      Updated {new Date(settings.resumeUpdatedAt).toLocaleDateString()}
                    </p>)}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <a href={settings.resumeUrl} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-xl border border-[var(--border)] hover:bg-white/10 text-xs font-semibold flex items-center gap-1.5">
                  Open <ExternalLink className="w-3.5 h-3.5"/>
                </a>
                <a href={settings.resumeUrl} download onClick={trackDownload} className="px-4 py-2 rounded-xl accent-bg text-slate-950 text-xs font-semibold flex items-center gap-1.5 hover:opacity-90">
                  <Download className="w-3.5 h-3.5"/> Download PDF
                </a>
              </div>
            </div>

            <iframe src={settings.resumeUrl} title="Resume Preview" className="w-full h-[520px] rounded-xl border border-[var(--border)] bg-white"/>
          </GlassCard>
        </Reveal>
      </div>
    </section>);
}
