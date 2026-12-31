import { useState } from 'react';
import { Mail, MapPin, Send, Loader2, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';
import { api, getApiError } from '../../lib/api';
import { DynamicIcon } from '../../lib/icons';
import { Reveal, SectionHeader } from '../effects/Reveal';
import { GlassCard } from '../ui/GlassCard';
import { MagneticButton } from '../ui/MagneticButton';
export function ContactSection({ settings, socials }) {
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '', website: '' });
    const [submitting, setSubmitting] = useState(false);
    const [sent, setSent] = useState(false);
    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            await api.post('/public/contact', form);
            setSent(true);
            setForm({ name: '', email: '', subject: '', message: '', website: '' });
            toast.success('Message sent successfully!');
        }
        catch (err) {
            toast.error(getApiError(err));
        }
        finally {
            setSubmitting(false);
        }
    };
    const inputCls = 'w-full px-4 py-3 rounded-xl bg-black/15 dark:bg-white/5 border border-[var(--border)] text-sm focus:outline-none focus:border-[var(--accent)]';
    const linkedin = socials.find((s) => s.platform.toLowerCase().includes('linkedin'));
    return (<section id="contact" className="py-20">
      <div className="max-w-6xl mx-auto px-4">
        <Reveal>
          <SectionHeader eyebrow="13 // Contact" title="Let’s Work Together" subtitle="Have a role, freelance project, or question? Send a message directly."/>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-6">
          <Reveal className="lg:col-span-5 space-y-4">
            <GlassCard className="p-6 space-y-5">
              {settings.email && (<a href={`mailto:${settings.email}`} className="flex items-center gap-3 group">
                  <div className="w-10 h-10 rounded-xl bg-[rgba(var(--accent-rgb)/0.14)] accent-text flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5"/>
                  </div>
                  <div>
                    <p className="text-xs text-[var(--text-soft)]">Email</p>
                    <p className="text-sm font-medium group-hover:text-[var(--accent)] transition-colors">{settings.email}</p>
                  </div>
                </a>)}

              {settings.location && (<div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[rgba(var(--accent-rgb)/0.14)] accent-text flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5"/>
                  </div>
                  <div>
                    <p className="text-xs text-[var(--text-soft)]">Location</p>
                    <p className="text-sm font-medium">{settings.location}</p>
                  </div>
                </div>)}

              {linkedin && (<a href={linkedin.url} target="_blank" rel="noreferrer" className="flex items-center gap-3 group">
                  <div className="w-10 h-10 rounded-xl bg-[rgba(var(--accent-rgb)/0.14)] accent-text flex items-center justify-center shrink-0">
                    <DynamicIcon name="Linkedin" className="w-5 h-5"/>
                  </div>
                  <div>
                    <p className="text-xs text-[var(--text-soft)]">LinkedIn</p>
                    <p className="text-sm font-medium group-hover:text-[var(--accent)] transition-colors">{linkedin.label}</p>
                  </div>
                </a>)}
            </GlassCard>

            {settings.mapEmbedUrl && (<div className="glass rounded-2xl overflow-hidden h-56">
                <iframe src={settings.mapEmbedUrl} title="Location map" className="w-full h-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade"/>
              </div>)}
          </Reveal>

          <Reveal className="lg:col-span-7">
            <GlassCard className="p-6 sm:p-8">
              {sent ? (<div className="py-12 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto"/>
                  <h3 className="text-xl font-semibold">Message Received!</h3>
                  <p className="text-sm text-[var(--text-muted)]">Thanks for reaching out — I&apos;ll reply as soon as possible.</p>
                  <button onClick={() => setSent(false)} className="mt-2 text-xs accent-text hover:underline">
                    Send another message
                  </button>
                </div>) : (<form onSubmit={handleSubmit} className="space-y-4">
                  {/* Honeypot spam protection — hidden from humans */}
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} className="hidden" aria-hidden="true"/>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium mb-1.5">Name *</label>
                      <input id="contact-name" required minLength={2} className={inputCls} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name"/>
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-medium mb-1.5">Email *</label>
                      <input id="contact-email" type="email" required className={inputCls} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com"/>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-xs font-medium mb-1.5">Subject</label>
                    <input id="contact-subject" className={inputCls} value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder="Project inquiry, opportunity..."/>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-medium mb-1.5">Message *</label>
                    <textarea id="contact-message" rows={5} required minLength={10} className={inputCls} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell me a bit about what you have in mind..."/>
                  </div>

                  <MagneticButton type="submit" disabled={submitting} className="w-full sm:w-auto px-6 py-3 rounded-xl accent-bg text-slate-950 font-semibold text-sm flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-60">
                    {submitting ? <Loader2 className="w-4 h-4 animate-spin"/> : <Send className="w-4 h-4"/>}
                    Send Message
                  </MagneticButton>
                </form>)}
            </GlassCard>
          </Reveal>
        </div>
      </div>
    </section>);
}
