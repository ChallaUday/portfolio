import { AlertTriangle, X } from 'lucide-react';
export function ConfirmDialog({ open, title, description, confirmLabel = 'Delete', loading = false, onConfirm, onCancel, }) {
    if (!open)
        return null;
    return (<div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm">
      <div className="glass-strong rounded-2xl w-full max-w-md p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-500/15 text-rose-400 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5"/>
            </div>
            <div>
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="text-sm text-[var(--text-muted)] mt-1">{description}</p>
            </div>
          </div>
          <button onClick={onCancel} className="p-1.5 rounded-lg hover:bg-white/10 transition-colors" aria-label="Close">
            <X className="w-4 h-4"/>
          </button>
        </div>

        <div className="flex items-center justify-end gap-3 mt-6">
          <button onClick={onCancel} disabled={loading} className="px-4 py-2 rounded-xl border border-[var(--border)] text-sm font-medium hover:bg-white/5 transition-colors">
            Cancel
          </button>
          <button onClick={onConfirm} disabled={loading} className="px-4 py-2 rounded-xl bg-rose-500 hover:bg-rose-600 text-white text-sm font-medium transition-colors disabled:opacity-60">
            {loading ? 'Deleting...' : confirmLabel}
          </button>
        </div>
      </div>
    </div>);
}
