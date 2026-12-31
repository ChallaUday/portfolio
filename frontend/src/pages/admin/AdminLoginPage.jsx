import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { Lock, Loader2, ArrowLeft, Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '../../contexts/AuthContext';
import { getApiError } from '../../lib/api';
export function AdminLoginPage() {
    const { user, login } = useAuth();
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPw, setShowPw] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    if (user) {
        return <Navigate to="/admin" replace/>;
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            await login(email, password);
            toast.success('Welcome back!');
            navigate('/admin', { replace: true });
        }
        catch (err) {
            toast.error(getApiError(err));
        }
        finally {
            setSubmitting(false);
        }
    };
    return (<div className="min-h-screen flex items-center justify-center px-4 py-12 relative overflow-hidden">
      <div className="pointer-events-none absolute -top-32 -left-32 w-96 h-96 rounded-full bg-[rgba(var(--accent-rgb)/0.16)] blur-3xl"/>
      <div className="pointer-events-none absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-indigo-500/15 blur-3xl"/>

      <div className="glass-strong rounded-3xl w-full max-w-md p-8 shadow-2xl relative z-10">
        <a href="/" className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)] hover:text-[var(--text)] mb-6 transition-colors">
          <ArrowLeft className="w-3.5 h-3.5"/>
          Back to portfolio
        </a>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-11 h-11 rounded-2xl bg-[rgba(var(--accent-rgb)/0.15)] accent-text flex items-center justify-center">
            <Lock className="w-5 h-5"/>
          </div>
          <div>
            <h1 className="text-2xl font-bold">Admin Sign In</h1>
            <p className="text-sm text-[var(--text-muted)]">Owner access only — no public sign-up.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="admin-email" className="block text-sm font-medium mb-1.5">
              Email
            </label>
            <input id="admin-email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@portfolio.local" className="w-full px-4 py-2.5 rounded-xl bg-black/15 dark:bg-white/5 border border-[var(--border)] text-sm focus:outline-none focus:border-[var(--accent)]"/>
          </div>

          <div>
            <label htmlFor="admin-password" className="block text-sm font-medium mb-1.5">
              Password
            </label>
            <div className="relative">
              <input id="admin-password" type={showPw ? 'text' : 'password'} required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="w-full px-4 py-2.5 pr-11 rounded-xl bg-black/15 dark:bg-white/5 border border-[var(--border)] text-sm focus:outline-none focus:border-[var(--accent)]"/>
              <button type="button" onClick={() => setShowPw((v) => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text)]" aria-label={showPw ? 'Hide password' : 'Show password'}>
                {showPw ? <EyeOff className="w-4 h-4"/> : <Eye className="w-4 h-4"/>}
              </button>
            </div>
          </div>

          <button type="submit" disabled={submitting} className="w-full py-2.5 rounded-xl accent-bg text-slate-950 font-semibold text-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-60 mt-2">
            {submitting && <Loader2 className="w-4 h-4 animate-spin"/>}
            Sign In to Dashboard
          </button>
        </form>
      </div>
    </div>);
}
