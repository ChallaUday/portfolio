import { Navigate, Outlet } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
export function ProtectedRoute() {
    const { user, loading } = useAuth();
    if (loading) {
        return (<div className="min-h-screen flex items-center justify-center bg-[var(--bg)]">
        <Loader2 className="w-7 h-7 animate-spin accent-text"/>
      </div>);
    }
    if (!user) {
        return <Navigate to="/admin/login" replace/>;
    }
    return <Outlet />;
}
