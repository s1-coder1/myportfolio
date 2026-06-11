import { useState, useEffect } from 'react';

export function useTheme() {
  const [theme, setTheme] = useState(() => {
    const stored = localStorage.getItem('br-theme');
    return stored || 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('br-theme', theme);
  }, [theme]);

  const toggle = () => setTheme(t => (t === 'dark' ? 'light' : 'dark'));

  return { theme, toggle };
}

export function useLang() {
  const [lang, setLang] = useState(() => {
    return localStorage.getItem('br-lang') || 'en';
  });

  const changeLang = (l) => {
    setLang(l);
    localStorage.setItem('br-lang', l);
  };

  return { lang, changeLang };
}
