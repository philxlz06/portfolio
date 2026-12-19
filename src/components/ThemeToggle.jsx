import { useState } from 'react';
import { themeLabels } from '../data';

const THEME_COLORS = { dark: '#0a0d0a', light: '#ffffff' };

// The initial theme is set on <html> by an inline script in index.html,
// before first paint, so we just read it back here.
const currentTheme = () => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');

export default function ThemeToggle() {
  const [theme, setTheme] = useState(currentTheme);
  const next = theme === 'dark' ? 'light' : 'dark';

  const toggle = () => {
    document.documentElement.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[next]);
    try {
      localStorage.setItem('theme', next);
    } catch {
      // storage unavailable (private mode etc.): the toggle still works for this visit
    }
    setTheme(next);
  };

  return (
    <button type="button" className="theme-toggle" onClick={toggle}>
      {themeLabels[next]}
    </button>
  );
}
