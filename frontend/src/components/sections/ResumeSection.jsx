import { Download, ExternalLink, FileText } from 'lucide-react';
import { api } from '../../lib/api';
import { Reveal, SectionHeader } from '../effects/Reveal';
import { GlassCard } from '../ui/GlassCard';

function getDriveFileId(url) {
  const match = String(url || '').match(/\/d\/([a-zA-Z0-9_-]+)/);
  return match ? match[1] : null;
}

export function ResumeSection({ settings }) {
  if (!settings.resumeUrl) return null;

  const driveId = getDriveFileId(settings.resumeUrl);
  const previewUrl = driveId ? `https://drive.google.com/file/d/${driveId}/preview` : settings.resumeUrl;
  const openUrl = settings.resumeUrl;
  const downloadUrl = driveId ? `https://drive.google.com/uc?export=download&id=${driveId}` : settings.resumeUrl;

  const trackDownload = () => {
    api.post('/public/track', { type: 'RESUME_DOWNLOAD', path: '/#resume' }).catch(() => {});
  };

  return (
    <section id="resume" className="py-20 border-t border-[var(--border)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <Reveal>
          <SectionHeader eyebrow="Resume" title="View & Download Resume" />
        </Reveal>
        <Reveal>
          <GlassCard className="p-5 sm:p-6 space-y-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[rgba(var(--accent-rgb)/0.1)] accent-text flex items-center justify-center">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-semibold text-sm">{settings.fullName} — Resume</p>
                  {settings.resumeUpdatedAt && (
                    <p className="text-xs text-[var(--text-soft)]">
                      Updated {new Date(settings.resumeUpdatedAt).toLocaleDateString()}
                    </p>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={openUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={trackDownload}
                  className="px-4 py-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] hover:border-[var(--accent)] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                >
                  Open Resume <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={downloadUrl}
                  target="_blank"
                  rel="noreferrer"
                  download
                  onClick={trackDownload}
                  className="px-4 py-2 rounded-lg accent-bg text-white text-xs font-semibold inline-flex items-center gap-1.5 hover:opacity-95 shadow-sm"
                >
                  <Download className="w-3.5 h-3.5" /> Download PDF
                </a>
              </div>
            </div>

            <iframe
              src={previewUrl}
              title="Resume Preview"
              className="w-full h-[520px] rounded-xl border border-[var(--border)] bg-white"
              allow="autoplay"
            />
          </GlassCard>
        </Reveal>
      </div>
    </section>
  );
}
