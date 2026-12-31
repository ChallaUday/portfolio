import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Plus, Trash2, Eye, EyeOff, Loader2, Pencil, X } from 'lucide-react';
import { toast } from 'sonner';
import { api, getApiError } from '../../lib/api';
import { AVAILABLE_ICONS, DynamicIcon } from '../../lib/icons';
import { GlassCard } from '../../components/ui/GlassCard';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
export function SkillsAdminPage() {
    const qc = useQueryClient();
    const { data: categories = [], isLoading } = useQuery({
        queryKey: ['admin-skill-categories'],
        queryFn: async () => (await api.get('/admin/skill-categories')).data,
    });
    const [newCatName, setNewCatName] = useState('');
    const [newCatIcon, setNewCatIcon] = useState('Code2');
    const [editingCat, setEditingCat] = useState(null);
    const [newSkillMap, setNewSkillMap] = useState({});
    const [deleteTarget, setDeleteTarget] = useState(null);
    const invalidate = () => {
        qc.invalidateQueries({ queryKey: ['admin-skill-categories'] });
        qc.invalidateQueries({ queryKey: ['portfolio'] });
        qc.invalidateQueries({ queryKey: ['admin-dashboard'] });
    };
    const createCat = useMutation({
        mutationFn: () => api.post('/admin/skill-categories', { name: newCatName.trim(), icon: newCatIcon }),
        onSuccess: () => {
            setNewCatName('');
            invalidate();
            toast.success('Category added');
        },
        onError: (err) => toast.error(getApiError(err)),
    });
    const updateCat = useMutation({
        mutationFn: (cat) => api.put(`/admin/skill-categories/${cat.id}`, { name: cat.name, icon: cat.icon }),
        onSuccess: () => {
            setEditingCat(null);
            invalidate();
            toast.success('Category updated');
        },
        onError: (err) => toast.error(getApiError(err)),
    });
    const toggleCatVisibility = useMutation({
        mutationFn: (cat) => api.patch(`/admin/skill-categories/${cat.id}/visibility`, { isVisible: !cat.isVisible }),
        onSuccess: invalidate,
        onError: (err) => toast.error(getApiError(err)),
    });
    const createSkill = useMutation({
        mutationFn: ({ categoryId, name }) => api.post('/admin/skills', { categoryId, name, icon: 'Sparkles' }),
        onSuccess: (_res, vars) => {
            setNewSkillMap((m) => ({ ...m, [vars.categoryId]: '' }));
            invalidate();
            toast.success('Skill added');
        },
        onError: (err) => toast.error(getApiError(err)),
    });
    const toggleSkillVisibility = useMutation({
        mutationFn: (item) => api.patch(`/admin/skills/${item.id}/visibility`, { isVisible: !item.isVisible }),
        onSuccess: invalidate,
        onError: (err) => toast.error(getApiError(err)),
    });
    const deleteMutation = useMutation({
        mutationFn: () => deleteTarget?.type === 'category'
            ? api.delete(`/admin/skill-categories/${deleteTarget.id}`)
            : api.delete(`/admin/skills/${deleteTarget.id}`),
        onSuccess: () => {
            setDeleteTarget(null);
            invalidate();
            toast.success('Deleted successfully');
        },
        onError: (err) => toast.error(getApiError(err)),
    });
    const handleAddCat = (e) => {
        e.preventDefault();
        if (!newCatName.trim())
            return;
        createCat.mutate();
    };
    const inputCls = 'px-3.5 py-2 rounded-xl bg-black/15 dark:bg-white/5 border border-[var(--border)] text-sm focus:outline-none focus:border-[var(--accent)]';
    return (<div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Skills</h1>
        <p className="text-sm text-[var(--text-muted)] mt-1">
          Organize your skills into grouped cards with icons (no percentage bars).
        </p>
      </div>

      <GlassCard className="p-5">
        <form onSubmit={handleAddCat} className="flex flex-wrap gap-3 items-center">
          <input className={`${inputCls} flex-1 min-w-[200px]`} placeholder="New category (e.g. Frontend, Backend, Tools)" value={newCatName} onChange={(e) => setNewCatName(e.target.value)}/>
          <select className={inputCls} value={newCatIcon} onChange={(e) => setNewCatIcon(e.target.value)}>
            {AVAILABLE_ICONS.map((icon) => (<option key={icon} value={icon} className="bg-slate-900">
                {icon}
              </option>))}
          </select>
          <button type="submit" disabled={createCat.isPending || !newCatName.trim()} className="px-4 py-2 rounded-xl accent-bg text-slate-950 font-semibold text-sm flex items-center gap-1.5 disabled:opacity-50">
            <Plus className="w-4 h-4"/> Add Category
          </button>
        </form>
      </GlassCard>

      {isLoading ? (<div className="py-20 flex justify-center">
          <Loader2 className="w-7 h-7 animate-spin accent-text"/>
        </div>) : !categories.length ? (<GlassCard className="p-12 text-center text-[var(--text-muted)]">
          No skill categories yet. Add one above to get started.
        </GlassCard>) : (<div className="grid md:grid-cols-2 gap-5">
          {categories.map((cat) => (<GlassCard key={cat.id} className={`p-5 space-y-4 ${!cat.isVisible ? 'opacity-60' : ''}`}>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[rgba(var(--accent-rgb)/0.14)] accent-text flex items-center justify-center">
                    <DynamicIcon name={cat.icon} className="w-4 h-4"/>
                  </div>
                  <h3 className="font-semibold">{cat.name}</h3>
                </div>
                <div className="flex items-center gap-1">
                  <button onClick={() => toggleCatVisibility.mutate(cat)} className="p-1.5 rounded-lg hover:bg-white/10" title="Toggle visibility">
                    {cat.isVisible ? <Eye className="w-4 h-4 accent-text"/> : <EyeOff className="w-4 h-4"/>}
                  </button>
                  <button onClick={() => setEditingCat(cat)} className="p-1.5 rounded-lg hover:bg-white/10" title="Edit">
                    <Pencil className="w-4 h-4"/>
                  </button>
                  <button onClick={() => setDeleteTarget({ type: 'category', id: cat.id, label: cat.name })} className="p-1.5 rounded-lg text-rose-400 hover:bg-rose-500/10" title="Delete">
                    <Trash2 className="w-4 h-4"/>
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {cat.items.map((item) => (<span key={item.id} className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs border border-[var(--border)] bg-white/5 ${!item.isVisible ? 'opacity-50 line-through' : ''}`}>
                    {item.name}
                    <button type="button" onClick={() => toggleSkillVisibility.mutate(item)} className="hover:text-[var(--accent)]" title="Toggle visibility">
                      {item.isVisible ? <Eye className="w-3 h-3"/> : <EyeOff className="w-3 h-3"/>}
                    </button>
                    <button type="button" onClick={() => setDeleteTarget({ type: 'skill', id: item.id, label: item.name })} className="hover:text-rose-400" title="Delete skill">
                      <X className="w-3 h-3"/>
                    </button>
                  </span>))}
              </div>

              <div className="flex gap-2 pt-2 border-t border-[var(--border)]">
                <input className={`${inputCls} flex-1`} placeholder="Add skill (e.g. React, Node.js)" value={newSkillMap[cat.id] || ''} onChange={(e) => setNewSkillMap((m) => ({ ...m, [cat.id]: e.target.value }))} onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                        e.preventDefault();
                        const val = (newSkillMap[cat.id] || '').trim();
                        if (val)
                            createSkill.mutate({ categoryId: cat.id, name: val });
                    }
                }}/>
                <button type="button" onClick={() => {
                    const val = (newSkillMap[cat.id] || '').trim();
                    if (val)
                        createSkill.mutate({ categoryId: cat.id, name: val });
                }} className="px-3 py-2 rounded-xl border border-[var(--border)] hover:bg-white/10 text-xs font-medium">
                  Add
                </button>
              </div>
            </GlassCard>))}
        </div>)}

      {editingCat && (<div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm">
          <div className="glass-strong rounded-2xl w-full max-w-md p-6 space-y-4">
            <h3 className="text-lg font-semibold">Edit Category</h3>
            <input className={`${inputCls} w-full`} value={editingCat.name} onChange={(e) => setEditingCat({ ...editingCat, name: e.target.value })}/>
            <select className={`${inputCls} w-full`} value={editingCat.icon} onChange={(e) => setEditingCat({ ...editingCat, icon: e.target.value })}>
              {AVAILABLE_ICONS.map((icon) => (<option key={icon} value={icon} className="bg-slate-900">
                  {icon}
                </option>))}
            </select>
            <div className="flex justify-end gap-2">
              <button onClick={() => setEditingCat(null)} className="px-4 py-2 rounded-xl border border-[var(--border)] text-sm">
                Cancel
              </button>
              <button onClick={() => updateCat.mutate(editingCat)} className="px-4 py-2 rounded-xl accent-bg text-slate-950 font-semibold text-sm">
                Save
              </button>
            </div>
          </div>
        </div>)}

      <ConfirmDialog open={Boolean(deleteTarget)} title={`Delete ${deleteTarget?.type}?`} description={`Are you sure you want to remove "${deleteTarget?.label}"?`} loading={deleteMutation.isPending} onCancel={() => setDeleteTarget(null)} onConfirm={() => deleteMutation.mutate()}/>
    </div>);
}
