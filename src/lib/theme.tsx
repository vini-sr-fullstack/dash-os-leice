'use client';
import { createContext, useContext, useEffect, useState } from 'react';
type Theme = 'light' | 'dark';
const ThemeCtx = createContext<{theme: Theme, toggle: () => void} | null>(null);
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light');
  useEffect(() => {
    const stored = window.localStorage.getItem('theme');
    if (stored === 'dark' || stored === 'light') setTheme(stored);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    window.localStorage.setItem('theme', theme);
  }, [theme]);
  return <ThemeCtx.Provider value={{theme, toggle:()=>setTheme(t=>t==='dark'?'light':'dark')}}>{children}</ThemeCtx.Provider>;
}
export function useThemeMode(){const ctx=useContext(ThemeCtx);if(!ctx)throw new Error('useThemeMode must be used within ThemeProvider');return ctx;}
