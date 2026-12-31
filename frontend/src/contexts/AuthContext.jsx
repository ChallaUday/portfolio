import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { api } from '../lib/api';

const AuthContext = createContext(null);
const SESSION_FLAG = 'portfolio_has_session';

export function AuthProvider({ children }) {
  const { pathname } = useLocation();
  const isAdminRoute = pathname.startsWith('/admin');
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const checkedRef = useRef(false);

  const refreshUser = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/auth/me');
      setUser(data.user);
      localStorage.setItem(SESSION_FLAG, '1');
    } catch {
      // Only attempt refresh if the browser previously had an active admin session
      if (localStorage.getItem(SESSION_FLAG)) {
        try {
          const { data } = await api.post('/auth/refresh');
          setUser(data.user);
        } catch {
          localStorage.removeItem(SESSION_FLAG);
          setUser(null);
        }
      } else {
        setUser(null);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Never fire auth checks on public portfolio pages
    if (!isAdminRoute) return;
    if (checkedRef.current) return;
    checkedRef.current = true;
    refreshUser();
  }, [isAdminRoute]);

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    localStorage.setItem(SESSION_FLAG, '1');
    checkedRef.current = true;
    setUser(data.user);
  };

  const logout = async () => {
    await api.post('/auth/logout');
    localStorage.removeItem(SESSION_FLAG);
    checkedRef.current = false;
    setUser(null);
  };

  const effectiveLoading = isAdminRoute && !checkedRef.current ? true : loading;

  return (
    <AuthContext.Provider value={{ user, loading: effectiveLoading, login, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
