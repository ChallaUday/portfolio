import { useEffect, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Save, Loader2, Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { api, getApiError } from '../../lib/api';
import { GlassCard } from '../../components/ui/GlassCard';
import { ImageUploadField } from '../../components/ui/ImageUploadField';
export function ProfileSettingsPage() {
    const qc = useQueryClient();
    const { data, isLoading } = useQuery({
        queryKey: ['admin-settings'],
        queryFn: async () => (await api.get('/admin/settings')).data,
    });
    const [form, setForm] = useState({});
    const [rolesText, setRolesText] = useState('');
    const [quickFacts, setQuickFacts] = useState([]);
    const [counters, setCounters] = useState([]);
    useEffect(() => {
        if (data) {
            setForm(data);
            setRolesText((data.roles || []).join('\n'));
            setQuickFacts(data.quickFacts || []);
            setCounters(data.counters || []);
        }
    }, [data]);
    const mutation = useMutation({
        mutationFn: async (payload) => (await api.put('/admin/settings', payload)).data,
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ['admin-settings'] });
            qc.invalidateQueries({ queryKey: ['portfolio'] });
            toast.success('Profile settings saved!');
        },
        onError: (err) => toast.error(getApiError(err)),
    });
    const handleSubmit = (e) => {
        e.preventDefault();
        mutation.mutate({
            fullName: form.fullName,
            initials: form.initials,
            roles: rolesText.split('\n').map((s) => s.trim()).filter(Boolean),
            heroTagline: form.heroTagline,
            aboutTitle: form.aboutTitle,
            aboutStory: form.aboutStory,
            photoUrl: form.photoUrl,
            aboutPhotoUrl: form.aboutPhotoUrl,
            location: form.location,
            mapEmbedUrl: form.mapEmbedUrl,
            email: form.email,
            phone: form.phone,
            openToWork: form.openToWork,
            openToWorkText: form.openToWorkText,
            resumeUrl: form.resumeUrl,
            githubUsername: form.githubUsername,
            heroCtaPrimary: form.heroCtaPrimary,
            heroCtaSecondary: form.heroCtaSecondary,
            quickFacts: quickFacts.filter((q) => q.label.trim() && q.value.trim()),
            counters: counters.filter((c) => c.label.trim()),
            footerText: form.footerText,
        });
    };
    if (isLoading) {
        return (<div className="py-24 flex justify-center">
        <Loader2 className="w-7 h-7 animate-spin accent-text"/>
      </div>);
    }
    const inputCls = 'w-full px-3.5 py-2.5 rounded-xl bg-black/15 dark:bg-white/5 border border-[var(--border)] text-sm focus:outline-none focus:border-[var(--accent)]';
    return (<form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Profile & Resume</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">
            Edit hero text, bio, contact info, buttons, photos, and resume PDF.
          </p>
        </div>
        <button type="submit" disabled={mutation.isPending} className="px-5 py-2.5 rounded-xl accent-bg text-slate-950 font-semibold text-sm flex items-center gap-2 hover:opacity-90 disabled:opacity-60">
          {mutation.isPending ? <Loader2 className="w-4 h-4 animate-spin"/> : <Save className="w-4 h-4"/>}
          Save Changes
        </button>
      </div>

      <GlassCard className="p-6 space-y-5">
        <h2 className="text-lg font-semibold">Hero & Identity</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium mb-1.5">Full Name</label>
            <input className={inputCls} value={form.fullName || ''} onChange={(e) => setForm({ ...form, fullName: e.target.value })}/>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Initials (Preloader)</label>
            <input className={inputCls} maxLength={4} value={form.initials || ''} onChange={(e) => setForm({ ...form, initials: e.target.value })}/>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1.5">Typing Roles (one per line)</label>
          <textarea rows={3} className={inputCls} value={rolesText} onChange={(e) => setRolesText(e.target.value)} placeholder="Full Stack Developer&#10;React & Node.js Engineer"/>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1.5">Hero Tagline</label>
          <textarea rows={2} className={inputCls} value={form.heroTagline || ''} onChange={(e) => setForm({ ...form, heroTagline: e.target.value })}/>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1.5">Primary Button Text</label>
            <input className={inputCls} value={form.heroCtaPrimary || ''} onChange={(e) => setForm({ ...form, heroCtaPrimary: e.target.value })}/>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Secondary Button Text</label>
            <input className={inputCls} value={form.heroCtaSecondary || ''} onChange={(e) => setForm({ ...form, heroCtaSecondary: e.target.value })}/>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <label className="flex items-center gap-2.5 text-sm font-medium cursor-pointer">
            <input type="checkbox" checked={Boolean(form.openToWork)} onChange={(e) => setForm({ ...form, openToWork: e.target.checked })} className="w-4 h-4 accent-[var(--accent)]"/>
            Show "Open to work" badge
          </label>
          <input className={`${inputCls} sm:w-64`} value={form.openToWorkText || ''} onChange={(e) => setForm({ ...form, openToWorkText: e.target.value })} placeholder="Open to work"/>
        </div>
      </GlassCard>

      <GlassCard className="p-6 space-y-5">
        <h2 className="text-lg font-semibold">Photos & Resume</h2>
        <ImageUploadField label="Hero Photo" value={form.photoUrl || ''} onChange={(url) => setForm({ ...form, photoUrl: url })}/>
        <ImageUploadField label="About Section Photo (optional)" value={form.aboutPhotoUrl || ''} onChange={(url) => setForm({ ...form, aboutPhotoUrl: url })}/>
        <ImageUploadField label="Resume PDF" value={form.resumeUrl || ''} onChange={(url) => setForm({ ...form, resumeUrl: url })} accept="application/pdf" isDocument hint="Upload a PDF resume so visitors can preview and download it."/>
      </GlassCard>

      <GlassCard className="p-6 space-y-5">
        <h2 className="text-lg font-semibold">About Story, Quick Facts & Counters</h2>
        <div>
          <label className="block text-sm font-medium mb-1.5">About Section Title</label>
          <input className={inputCls} value={form.aboutTitle || ''} onChange={(e) => setForm({ ...form, aboutTitle: e.target.value })}/>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5">Your Story</label>
          <textarea rows={5} className={inputCls} value={form.aboutStory || ''} onChange={(e) => setForm({ ...form, aboutStory: e.target.value })}/>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">Quick Facts</label>
            <button type="button" onClick={() => setQuickFacts([...quickFacts, { label: '', value: '' }])} className="text-xs accent-text flex items-center gap-1 hover:underline">
              <Plus className="w-3.5 h-3.5"/> Add Fact
            </button>
          </div>
          {quickFacts.map((fact, idx) => (<div key={idx} className="flex gap-2">
              <input className={inputCls} placeholder="Label (e.g. Location)" value={fact.label} onChange={(e) => {
                const next = [...quickFacts];
                next[idx] = { ...next[idx], label: e.target.value };
                setQuickFacts(next);
            }}/>
              <input className={inputCls} placeholder="Value" value={fact.value} onChange={(e) => {
                const next = [...quickFacts];
                next[idx] = { ...next[idx], value: e.target.value };
                setQuickFacts(next);
            }}/>
              <button type="button" onClick={() => setQuickFacts(quickFacts.filter((_, i) => i !== idx))} className="p-2.5 rounded-xl border border-[var(--border)] text-rose-400 hover:bg-rose-500/10">
                <Trash2 className="w-4 h-4"/>
              </button>
            </div>))}
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">Animated Counters (only real numbers!)</label>
            <button type="button" onClick={() => setCounters([...counters, { label: '', value: 0, suffix: '+' }])} className="text-xs accent-text flex items-center gap-1 hover:underline">
              <Plus className="w-3.5 h-3.5"/> Add Counter
            </button>
          </div>
          {counters.map((counter, idx) => (<div key={idx} className="grid grid-cols-12 gap-2">
              <input className={`${inputCls} col-span-5`} placeholder="Label" value={counter.label} onChange={(e) => {
                const next = [...counters];
                next[idx] = { ...next[idx], label: e.target.value };
                setCounters(next);
            }}/>
              <input type="number" className={`${inputCls} col-span-3`} placeholder="Value" value={counter.value} onChange={(e) => {
                const next = [...counters];
                next[idx] = { ...next[idx], value: Number(e.target.value) };
                setCounters(next);
            }}/>
              <input className={`${inputCls} col-span-3`} placeholder="Suffix (+)" value={counter.suffix || ''} onChange={(e) => {
                const next = [...counters];
                next[idx] = { ...next[idx], suffix: e.target.value };
                setCounters(next);
            }}/>
              <button type="button" onClick={() => setCounters(counters.filter((_, i) => i !== idx))} className="col-span-1 flex items-center justify-center rounded-xl border border-[var(--border)] text-rose-400 hover:bg-rose-500/10">
                <Trash2 className="w-4 h-4"/>
              </button>
            </div>))}
        </div>
      </GlassCard>

      <GlassCard className="p-6 space-y-5">
        <h2 className="text-lg font-semibold">Contact, Location & GitHub</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1.5">Email</label>
            <input className={inputCls} value={form.email || ''} onChange={(e) => setForm({ ...form, email: e.target.value })}/>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Phone (optional)</label>
            <input className={inputCls} value={form.phone || ''} onChange={(e) => setForm({ ...form, phone: e.target.value })}/>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Location</label>
            <input className={inputCls} value={form.location || ''} onChange={(e) => setForm({ ...form, location: e.target.value })}/>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">GitHub Username (for live activity)</label>
            <input className={inputCls} placeholder="e.g. octocat" value={form.githubUsername || ''} onChange={(e) => setForm({ ...form, githubUsername: e.target.value })}/>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5">Google Maps Embed URL (optional)</label>
          <input className={inputCls} placeholder="https://www.google.com/maps/embed?..." value={form.mapEmbedUrl || ''} onChange={(e) => setForm({ ...form, mapEmbedUrl: e.target.value })}/>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5">Footer Text</label>
          <input className={inputCls} value={form.footerText || ''} onChange={(e) => setForm({ ...form, footerText: e.target.value })}/>
        </div>
      </GlassCard>
    </form>);
}
