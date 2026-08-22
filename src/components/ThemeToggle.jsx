import { useState } from 'react';
import { Sun, Moon } from 'lucide-react';
import { getCurrentTheme, setTheme } from '../lib/theme';

export default function ThemeToggle({ className = '' }) {
  const [theme, setThemeState] = useState(() =>
    typeof document === 'undefined' ? 'light' : getCurrentTheme()
  );

  const toggle = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    setThemeState(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
      aria-pressed={theme === 'light'}
      className={`w-9 h-9 rounded-full border border-(--border) flex items-center justify-center text-(--ink) hover:border-(--border-strong) hover:bg-(--surface) transition-colors cursor-pointer ${className}`}
    >
      {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
    </button>
  );
}
