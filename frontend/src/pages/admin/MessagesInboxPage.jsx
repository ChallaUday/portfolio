import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Mail, MailOpen, Trash2, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { api, getApiError } from '../../lib/api';
import { GlassCard } from '../../components/ui/GlassCard';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
export function MessagesInboxPage() {
    const qc = useQueryClient();
    const [deleteId, setDeleteId] = useState(null);
    const { data = [], isLoading } = useQuery({
        queryKey: ['admin-messages'],
        queryFn: async () => (await api.get('/admin/messages')).data,
    });
    const toggleMutation = useMutation({
        mutationFn: async ({ id, isRead }) => api.patch(`/admin/messages/${id}`, { isRead }),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ['admin-messages'] });
            qc.invalidateQueries({ queryKey: ['admin-dashboard'] });
        },
        onError: (err) => toast.error(getApiError(err)),
    });
    const deleteMutation = useMutation({
        mutationFn: async (id) => api.delete(`/admin/messages/${id}`),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ['admin-messages'] });
            qc.invalidateQueries({ queryKey: ['admin-dashboard'] });
            toast.success('Message deleted');
            setDeleteId(null);
        },
        onError: (err) => toast.error(getApiError(err)),
    });
    return (<div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Messages Inbox</h1>
        <p className="text-sm text-[var(--text-muted)] mt-1">
          Messages submitted through your portfolio contact form.
        </p>
      </div>

      {isLoading ? (<div className="py-20 flex justify-center">
          <Loader2 className="w-7 h-7 animate-spin accent-text"/>
        </div>) : !data.length ? (<GlassCard className="p-12 text-center text-[var(--text-muted)]">
          No messages yet. They will show up here when someone contacts you.
        </GlassCard>) : (<div className="space-y-4">
          {data.map((msg) => (<GlassCard key={msg.id} className={`p-5 ${!msg.isRead ? 'border-[rgba(var(--accent-rgb)/0.5)]' : ''}`}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    {!msg.isRead && <span className="w-2.5 h-2.5 rounded-full accent-bg"/>}
                    <h3 className="font-semibold">{msg.name}</h3>
                    <a href={`mailto:${msg.email}`} className="text-xs accent-text hover:underline">
                      {msg.email}
                    </a>
                  </div>
                  {msg.subject && <p className="text-sm font-medium mt-1">{msg.subject}</p>}
                  <p className="text-xs text-[var(--text-soft)] mt-0.5">
                    {new Date(msg.createdAt).toLocaleString()}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button onClick={() => toggleMutation.mutate({ id: msg.id, isRead: !msg.isRead })} className="p-2 rounded-xl border border-[var(--border)] hover:bg-white/10 text-xs flex items-center gap-1.5" title={msg.isRead ? 'Mark unread' : 'Mark read'}>
                    {msg.isRead ? <Mail className="w-4 h-4"/> : <MailOpen className="w-4 h-4"/>}
                    {msg.isRead ? 'Unread' : 'Read'}
                  </button>
                  <button onClick={() => setDeleteId(msg.id)} className="p-2 rounded-xl border border-[var(--border)] text-rose-400 hover:bg-rose-500/10" aria-label="Delete message">
                    <Trash2 className="w-4 h-4"/>
                  </button>
                </div>
              </div>
              <p className="mt-4 text-sm text-[var(--text-muted)] whitespace-pre-wrap leading-relaxed border-t border-[var(--border)] pt-3">
                {msg.message}
              </p>
            </GlassCard>))}
        </div>)}

      <ConfirmDialog open={Boolean(deleteId)} title="Delete message?" description="This action cannot be undone." loading={deleteMutation.isPending} onCancel={() => setDeleteId(null)} onConfirm={() => deleteId && deleteMutation.mutate(deleteId)}/>
    </div>);
}
