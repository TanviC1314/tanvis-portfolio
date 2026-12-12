import { useCallback, useEffect, useState } from 'react';

const KEY = 'tanvi-theme';

// Space (dark) is the default; "daylight" is an explicit choice.
export function initTheme() {
  try {
    if (localStorage.getItem(KEY) === 'light') document.documentElement.setAttribute('data-theme', 'light');
  } catch {
    /* storage unavailable: keep the default */
  }
}

const current = () => (document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark');

export function useTheme() {
  const [theme, setTheme] = useState(current);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#EAF4FF' : '#0B1026');
  }, [theme]);

  const toggle = useCallback(() => {
    setTheme((t) => {
      const next = t === 'light' ? 'dark' : 'light';
      try {
        localStorage.setItem(KEY, next);
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  return [theme, toggle];
}
