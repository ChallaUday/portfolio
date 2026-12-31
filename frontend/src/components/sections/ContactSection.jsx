import { useState } from 'react';
import { Mail, MapPin, Send, Loader2, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { toast } from 'sonner';
import { api, getApiError } from '../../lib/api';
import { Reveal, SectionHeader } from '../effects/Reveal';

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
    } catch (err) {
      toast.error(getApiError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const inputCls =
    'w-full px-3.5 py-2.5 rounded-lg bg-[var(--bg)] border border-[var(--border)] text-sm placeholder:text-[var(--text-soft)] focus:outline-none focus:border-[var(--accent)] transition-colors';

  const linkedin = socials.find((s) => s.platform.toLowerCase().includes('linkedin'));

  return (
    <section id="contact" className="py-24 border-t border-[var(--border)]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <Reveal>
          <SectionHeader
            eyebrow="Contact"
            title="Start a Conversation"
            subtitle="Open to engineering roles, technical consulting, and thoughtful collaborations."
          />
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <Reveal className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] divide-y divide-[var(--border)]">
              {settings.email && (
                <a href={`mailto:${settings.email}`} className="flex items-center justify-between gap-4 px-5 py-4 hover:bg-white/[0.02] transition-colors group">
                  <div className="flex items-center gap-3 min-w-0">
                    <Mail className="w-4 h-4 accent-text shrink-0" />
                    <div className="min-w-0">
                      <p className="font-mono-code text-[10px] uppercase tracking-wider text-[var(--text-soft)]">Email</p>
                      <p className="text-sm font-medium truncate">{settings.email}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[var(--text-soft)] group-hover:text-[var(--text)] shrink-0" />
                </a>
              )}

              {settings.location && (
                <div className="flex items-center gap-3 px-5 py-4">
                  <MapPin className="w-4 h-4 accent-text shrink-0" />
                  <div>
                    <p className="font-mono-code text-[10px] uppercase tracking-wider text-[var(--text-soft)]">Location</p>
                    <p className="text-sm font-medium">{settings.location}</p>
                  </div>
                </div>
              )}

              {linkedin && (
                <a href={linkedin.url} target="_blank" rel="noreferrer" className="flex items-center justify-between gap-4 px-5 py-4 hover:bg-white/[0.02] transition-colors group">
                  <div>
                    <p className="font-mono-code text-[10px] uppercase tracking-wider text-[var(--text-soft)]">LinkedIn</p>
                    <p className="text-sm font-medium">{linkedin.label}</p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[var(--text-soft)] group-hover:text-[var(--text)] shrink-0" />
                </a>
              )}
            </div>

            {settings.mapEmbedUrl && (
              <div className="rounded-xl border border-[var(--border)] overflow-hidden h-56 bg-[var(--bg-elevated)]">
                <iframe
                  src={settings.mapEmbedUrl}
                  title="Location map"
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            )}
          </Reveal>

          <Reveal className="lg:col-span-7">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 sm:p-8">
              {sent ? (
                <div className="py-12 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                  <h3 className="text-lg font-semibold">Message sent</h3>
                  <p className="text-sm text-[var(--text-muted)]">Thanks for reaching out — I&apos;ll reply shortly.</p>
                  <button onClick={() => setSent(false)} className="mt-2 text-xs accent-text hover:underline font-mono-code">
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={(e) => setForm({ ...form, website: e.target.value })}
                    className="hidden"
                    aria-hidden="true"
                  />

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block font-mono-code text-[11px] uppercase tracking-wider text-[var(--text-soft)] mb-1.5">
                        Name
                      </label>
                      <input
                        id="contact-name"
                        required
                        minLength={2}
                        className={inputCls}
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Jane Doe"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block font-mono-code text-[11px] uppercase tracking-wider text-[var(--text-soft)] mb-1.5">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        className={inputCls}
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="jane@company.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block font-mono-code text-[11px] uppercase tracking-wider text-[var(--text-soft)] mb-1.5">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      className={inputCls}
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      placeholder="Role, project, or question"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block font-mono-code text-[11px] uppercase tracking-wider text-[var(--text-soft)] mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      minLength={10}
                      className={inputCls}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Share a quick overview..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-5 py-2.5 rounded-lg bg-[var(--text)] text-[var(--bg)] font-medium text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-60"
                  >
                    {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
