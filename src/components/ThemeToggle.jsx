import React, { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';

// Day / night switch. The choice is remembered in the browser.
export default function ThemeToggle() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'dark');
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('surve-theme', theme); } catch { /* ignore */ }
  }, [theme]);
  const night = theme === 'dark';
  return (
    <button className="theme-btn" onClick={() => setTheme(night ? 'light' : 'dark')}
      aria-label={night ? 'Switch to day mode' : 'Switch to night mode'} title={night ? 'Day mode' : 'Night mode'}>
      {night ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}
