import { useEffect, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Save, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { api, getApiError } from '../../lib/api';
import { ACCENT_PRESETS, BODY_FONTS, HEADING_FONTS, applySiteTheme } from '../../lib/theme';
import { GlassCard } from '../../components/ui/GlassCard';
import { ImageUploadField } from '../../components/ui/ImageUploadField';
export function ThemeSeoPage() {
    const qc = useQueryClient();
    const { data, isLoading } = useQuery({
        queryKey: ['admin-settings'],
        queryFn: async () => (await api.get('/admin/settings')).data,
    });
    const [form, setForm] = useState({});
    useEffect(() => {
        if (data)
            setForm(data);
    }, [data]);
    const mutation = useMutation({
        mutationFn: async (payload) => (await api.put('/admin/settings', payload)).data,
        onSuccess: (updated) => {
            applySiteTheme(updated);
            qc.invalidateQueries({ queryKey: ['admin-settings'] });
            qc.invalidateQueries({ queryKey: ['portfolio'] });
            toast.success('Theme & SEO settings saved!');
        },
        onError: (err) => toast.error(getApiError(err)),
    });
    const handleSubmit = (e) => {
        e.preventDefault();
        mutation.mutate({
            accentColor: form.accentColor,
            fontHeading: form.fontHeading,
            fontBody: form.fontBody,
            animationsEnabled: form.animationsEnabled,
            seoTitle: form.seoTitle,
            seoDescription: form.seoDescription,
            ogImageUrl: form.ogImageUrl,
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
          <h1 className="text-3xl font-bold tracking-tight">Theme & SEO</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">
            Customize your accent color, typography, animations, and search preview metadata.
          </p>
        </div>
        <button type="submit" disabled={mutation.isPending} className="px-5 py-2.5 rounded-xl accent-bg text-slate-950 font-semibold text-sm flex items-center gap-2 hover:opacity-90 disabled:opacity-60">
          {mutation.isPending ? <Loader2 className="w-4 h-4 animate-spin"/> : <Save className="w-4 h-4"/>}
          Save Settings
        </button>
      </div>

      <GlassCard className="p-6 space-y-5">
        <h2 className="text-lg font-semibold">Accent Color</h2>
        <div className="flex flex-wrap gap-3">
          {ACCENT_PRESETS.map((preset) => (<button key={preset.hex} type="button" onClick={() => setForm({ ...form, accentColor: preset.hex })} className={`flex items-center gap-2 px-3.5 py-2 rounded-xl border text-sm transition-all ${form.accentColor === preset.hex ? 'border-white scale-105' : 'border-[var(--border)] hover:border-white/30'}`}>
              <span className="w-4 h-4 rounded-full" style={{ backgroundColor: preset.hex }}/>
              {preset.name}
            </button>))}
        </div>
        <div className="flex items-center gap-3">
          <input type="color" value={form.accentColor || '#06b6d4'} onChange={(e) => setForm({ ...form, accentColor: e.target.value })} className="w-12 h-10 rounded-lg bg-transparent cursor-pointer border border-[var(--border)]"/>
          <input className={`${inputCls} w-40 font-mono-code`} value={form.accentColor || '#06b6d4'} onChange={(e) => setForm({ ...form, accentColor: e.target.value })}/>
        </div>
      </GlassCard>

      <GlassCard className="p-6 space-y-5">
        <h2 className="text-lg font-semibold">Typography & Motion</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1.5">Heading Font</label>
            <select className={inputCls} value={form.fontHeading || 'Space Grotesk'} onChange={(e) => setForm({ ...form, fontHeading: e.target.value })}>
              {HEADING_FONTS.map((font) => (<option key={font} value={font} className="bg-slate-900">
                  {font}
                </option>))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Body Font</label>
            <select className={inputCls} value={form.fontBody || 'Inter'} onChange={(e) => setForm({ ...form, fontBody: e.target.value })}>
              {BODY_FONTS.map((font) => (<option key={font} value={font} className="bg-slate-900">
                  {font}
                </option>))}
            </select>
          </div>
        </div>

        <label className="flex items-center gap-3 text-sm font-medium cursor-pointer pt-2">
          <input type="checkbox" checked={form.animationsEnabled ?? true} onChange={(e) => setForm({ ...form, animationsEnabled: e.target.checked })} className="w-4 h-4 accent-[var(--accent)]"/>
          Enable animations (aurora, particles, custom cursor, scroll reveals)
        </label>
      </GlassCard>

      <GlassCard className="p-6 space-y-5">
        <h2 className="text-lg font-semibold">SEO & Social Share</h2>
        <div>
          <label className="block text-sm font-medium mb-1.5">Page Title</label>
          <input className={inputCls} value={form.seoTitle || ''} onChange={(e) => setForm({ ...form, seoTitle: e.target.value })}/>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5">Meta Description</label>
          <textarea rows={3} className={inputCls} value={form.seoDescription || ''} onChange={(e) => setForm({ ...form, seoDescription: e.target.value })}/>
        </div>
        <ImageUploadField label="Share Image (Open Graph)" value={form.ogImageUrl || ''} onChange={(url) => setForm({ ...form, ogImageUrl: url })} hint="Recommended size: 1200x630px."/>
      </GlassCard>
    </form>);
}
