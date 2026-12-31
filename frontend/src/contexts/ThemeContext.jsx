import { createContext, useContext, useEffect, useState } from 'react';
const ThemeContext = createContext(null);
export function ThemeProvider({ children }) {
    const [mode, setMode] = useState(() => {
        const saved = localStorage.getItem('portfolio_theme');
        return saved === 'light' ? 'light' : 'dark';
    });
    useEffect(() => {
        const root = document.documentElement;
        if (mode === 'dark') {
            root.classList.add('dark');
        }
        else {
            root.classList.remove('dark');
        }
        localStorage.setItem('portfolio_theme', mode);
    }, [mode]);
    const toggleMode = () => setMode((m) => (m === 'dark' ? 'light' : 'dark'));
    return <ThemeContext.Provider value={{ mode, toggleMode }}>{children}</ThemeContext.Provider>;
}
export function useThemeMode() {
    const ctx = useContext(ThemeContext);
    if (!ctx)
        throw new Error('useThemeMode must be used inside ThemeProvider');
    return ctx;
}
