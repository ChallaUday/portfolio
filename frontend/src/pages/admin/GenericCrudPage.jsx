import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Plus, X, Loader2, Save } from 'lucide-react';
import { toast } from 'sonner';
import { api, getApiError } from '../../lib/api';
import { AVAILABLE_ICONS } from '../../lib/icons';
import { SortableList } from '../../components/admin/SortableList';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { GlassCard } from '../../components/ui/GlassCard';
import { ImageUploadField } from '../../components/ui/ImageUploadField';
import { MarkdownEditor } from '../../components/admin/MarkdownEditor';
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function GenericCrudPage({ config, }) {
    const qc = useQueryClient();
    const [modalOpen, setModalOpen] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [form, setForm] = useState(config.defaultValues);
    const [deleteTarget, setDeleteTarget] = useState(null);
    const { data: items = [], isLoading } = useQuery({
        queryKey: [config.queryKey],
        queryFn: async () => (await api.get(`/admin/${config.endpoint}`)).data,
    });
    const invalidate = () => {
        qc.invalidateQueries({ queryKey: [config.queryKey] });
        qc.invalidateQueries({ queryKey: ['portfolio'] });
        qc.invalidateQueries({ queryKey: ['admin-dashboard'] });
    };
    const saveMutation = useMutation({
        mutationFn: async (payload) => {
            if (editingId) {
                return api.put(`/admin/${config.endpoint}/${editingId}`, payload);
            }
            return api.post(`/admin/${config.endpoint}`, payload);
        },
        onSuccess: () => {
            setModalOpen(false);
            setEditingId(null);
            invalidate();
            toast.success(editingId ? 'Updated successfully' : 'Created successfully');
        },
        onError: (err) => toast.error(getApiError(err)),
    });
    const reorderMutation = useMutation({
        mutationFn: (orderedIds) => api.patch(`/admin/${config.endpoint}/reorder`, { orderedIds }),
        onSuccess: () => {
            invalidate();
            toast.success('Order updated');
        },
        onError: (err) => toast.error(getApiError(err)),
    });
    const toggleVisibility = useMutation({
        mutationFn: (item) => api.patch(`/admin/${config.endpoint}/${item.id}/visibility`, { isVisible: !item.isVisible }),
        onSuccess: invalidate,
        onError: (err) => toast.error(getApiError(err)),
    });
    const deleteMutation = useMutation({
        mutationFn: (id) => api.delete(`/admin/${config.endpoint}/${id}`),
        onSuccess: () => {
            setDeleteTarget(null);
            invalidate();
            toast.success('Deleted successfully');
        },
        onError: (err) => toast.error(getApiError(err)),
    });
    const openCreate = () => {
        setEditingId(null);
        setForm({ ...config.defaultValues });
        setModalOpen(true);
    };
    const openEdit = (item) => {
        setEditingId(item.id);
        const record = item;
        const next = {};
        for (const field of config.fields) {
            const val = record[field.name];
            if (field.type === 'tags' && Array.isArray(val)) {
                next[field.name] = val.join(', ');
            }
            else if (field.type === 'lines' && Array.isArray(val)) {
                next[field.name] = val.join('\n');
            }
            else {
                next[field.name] = val ?? config.defaultValues[field.name] ?? '';
            }
        }
        setForm(next);
        setModalOpen(true);
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        const payload = {};
        for (const field of config.fields) {
            const raw = form[field.name];
            if (field.type === 'tags') {
                payload[field.name] = String(raw || '')
                    .split(',')
                    .map((s) => s.trim())
                    .filter(Boolean);
            }
            else if (field.type === 'lines') {
                payload[field.name] = String(raw || '')
                    .split('\n')
                    .map((s) => s.trim())
                    .filter(Boolean);
            }
            else {
                payload[field.name] = raw;
            }
        }
        saveMutation.mutate(payload);
    };
    const inputCls = 'w-full px-3.5 py-2.5 rounded-xl bg-black/15 dark:bg-white/5 border border-[var(--border)] text-sm focus:outline-none focus:border-[var(--accent)]';
    return (<div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{config.title}</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">{config.subtitle}</p>
        </div>
        <button onClick={openCreate} className="px-4 py-2.5 rounded-xl accent-bg text-slate-950 font-semibold text-sm flex items-center gap-2 hover:opacity-90">
          <Plus className="w-4 h-4"/> {config.addLabel}
        </button>
      </div>

      {isLoading ? (<div className="py-20 flex justify-center">
          <Loader2 className="w-7 h-7 animate-spin accent-text"/>
        </div>) : !items.length ? (<GlassCard className="p-12 text-center space-y-3">
          <p className="text-[var(--text-muted)]">No items yet. This section stays hidden on your live site until you add one.</p>
          <button onClick={openCreate} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[var(--border)] hover:bg-white/10 text-sm font-medium">
            <Plus className="w-4 h-4 accent-text"/> {config.addLabel}
          </button>
        </GlassCard>) : (<SortableList items={items} onReorder={(newList) => {
                qc.setQueryData([config.queryKey], newList);
                reorderMutation.mutate(newList.map((i) => i.id));
            }} renderContent={config.renderItem} onEdit={openEdit} onDelete={(item) => setDeleteTarget(item)} onToggleVisibility={(item) => toggleVisibility.mutate(item)}/>)}

      {/* Create / Edit Modal */}
      {modalOpen && (<div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto">
          <div className="glass-strong rounded-3xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl my-auto">
            <div className="px-6 py-4 border-b border-[var(--border)] flex items-center justify-between">
              <h2 className="text-xl font-semibold">
                {editingId ? `Edit ${config.title.replace(/s$/, '')}` : config.addLabel}
              </h2>
              <button onClick={() => setModalOpen(false)} className="p-1.5 rounded-lg hover:bg-white/10" aria-label="Close modal">
                <X className="w-5 h-5"/>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="overflow-y-auto p-6 space-y-4">
              {config.fields.map((field) => (<div key={field.name}>
                  {field.type === 'checkbox' ? (<label className="flex items-center gap-2.5 text-sm font-medium cursor-pointer">
                      <input type="checkbox" checked={Boolean(form[field.name])} onChange={(e) => setForm({ ...form, [field.name]: e.target.checked })} className="w-4 h-4 accent-[var(--accent)]"/>
                      {field.label}
                    </label>) : field.type === 'image' ? (<ImageUploadField label={field.label} value={String(form[field.name] || '')} onChange={(url) => setForm({ ...form, [field.name]: url })} hint={field.hint}/>) : field.type === 'markdown' ? (<div className="space-y-1.5">
                      <label className="block text-sm font-medium">{field.label}</label>
                      <MarkdownEditor value={String(form[field.name] || '')} onChange={(val) => setForm({ ...form, [field.name]: val })}/>
                    </div>) : field.type === 'textarea' || field.type === 'lines' ? (<div className="space-y-1.5">
                      <label className="block text-sm font-medium">{field.label}</label>
                      <textarea rows={field.type === 'lines' ? 4 : 3} required={field.required} placeholder={field.placeholder} className={inputCls} value={String(form[field.name] || '')} onChange={(e) => setForm({ ...form, [field.name]: e.target.value })}/>
                      {field.hint && <p className="text-xs text-[var(--text-soft)]">{field.hint}</p>}
                    </div>) : field.type === 'select' ? (<div className="space-y-1.5">
                      <label className="block text-sm font-medium">{field.label}</label>
                      <select className={inputCls} value={String(form[field.name] || '')} onChange={(e) => setForm({ ...form, [field.name]: e.target.value })}>
                        {field.options?.map((o) => (<option key={o.value} value={o.value} className="bg-slate-900">
                            {o.label}
                          </option>))}
                      </select>
                    </div>) : field.type === 'icon' ? (<div className="space-y-1.5">
                      <label className="block text-sm font-medium">{field.label}</label>
                      <select className={inputCls} value={String(form[field.name] || 'Sparkles')} onChange={(e) => setForm({ ...form, [field.name]: e.target.value })}>
                        {AVAILABLE_ICONS.map((icon) => (<option key={icon} value={icon} className="bg-slate-900">
                            {icon}
                          </option>))}
                      </select>
                    </div>) : (<div className="space-y-1.5">
                      <label className="block text-sm font-medium">{field.label}</label>
                      <input type={field.type === 'url' ? 'url' : 'text'} required={field.required} placeholder={field.placeholder} className={inputCls} value={String(form[field.name] || '')} onChange={(e) => setForm({ ...form, [field.name]: e.target.value })}/>
                      {field.hint && <p className="text-xs text-[var(--text-soft)]">{field.hint}</p>}
                    </div>)}
                </div>))}

              <div className="flex justify-end gap-3 pt-4 border-t border-[var(--border)]">
                <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-xl border border-[var(--border)] text-sm hover:bg-white/5">
                  Cancel
                </button>
                <button type="submit" disabled={saveMutation.isPending} className="px-5 py-2 rounded-xl accent-bg text-slate-950 font-semibold text-sm flex items-center gap-2 disabled:opacity-60">
                  {saveMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin"/> : <Save className="w-4 h-4"/>}
                  {editingId ? 'Save Changes' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>)}

      <ConfirmDialog open={Boolean(deleteTarget)} title="Delete item?" description="This item will be permanently removed from your portfolio." loading={deleteMutation.isPending} onCancel={() => setDeleteTarget(null)} onConfirm={() => deleteTarget && deleteMutation.mutate(deleteTarget.id)}/>
    </div>);
}
