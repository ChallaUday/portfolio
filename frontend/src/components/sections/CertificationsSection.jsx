import { Award, ExternalLink } from 'lucide-react';
import { Reveal, SectionHeader } from '../effects/Reveal';
import { GlassCard } from '../ui/GlassCard';
export function CertificationsSection({ items }) {
    if (!items.length)
        return null;
    return (<section id="certifications" className="py-20">
      <div className="max-w-6xl mx-auto px-4">
        <Reveal>
          <SectionHeader eyebrow="07 // Certifications" title="Verified Credentials"/>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((cert, idx) => (<Reveal key={cert.id} delay={idx * 0.05}>
              <GlassCard className="overflow-hidden h-full flex flex-col">
                {cert.imageUrl && (<img src={cert.imageUrl} alt={cert.title} className="w-full h-40 object-cover border-b border-[var(--border)]"/>)}
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 text-xs accent-text mb-2">
                    <Award className="w-4 h-4"/>
                    <span>{cert.issuer}</span>
                  </div>
                  <h3 className="font-semibold text-base flex-1">{cert.title}</h3>
                  <div className="flex items-center justify-between mt-4 pt-3 border-t border-[var(--border)]">
                    <span className="text-xs text-[var(--text-soft)] font-mono-code">{cert.issueDate}</span>
                    {cert.credentialUrl && (<a href={cert.credentialUrl} target="_blank" rel="noreferrer" className="text-xs accent-text hover:underline flex items-center gap-1">
                        Verify <ExternalLink className="w-3.5 h-3.5"/>
                      </a>)}
                  </div>
                </div>
              </GlassCard>
            </Reveal>))}
        </div>
      </div>
    </section>);
}
