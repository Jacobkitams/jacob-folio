import React, { useState, useEffect, useRef } from 'react';

/**
 * Light / dark theme toggle.
 * Dark is the default. The `dark` class lives on <html>; an inline script in
 * index.html sets it before paint to avoid a flash. This component only writes
 * to localStorage when the visitor actually flips the toggle, so a fresh visit
 * always starts dark.
 */
const ThemeSwitcher = () => {
  const [isDark, setIsDark] = useState(
    () => typeof document !== 'undefined' && document.documentElement.classList.contains('dark')
  );
  const isFirstRun = useRef(true);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    if (isFirstRun.current) {
      isFirstRun.current = false;
      return;
    }
    try {
      localStorage.setItem('color-theme', isDark ? 'dark' : 'light');
    } catch {
      /* storage unavailable — ignore */
    }
  }, [isDark]);

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={() => setIsDark((v) => !v)}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Light mode' : 'Dark mode'}
    >
      <i className={`fas ${isDark ? 'fa-sun' : 'fa-moon'}`}></i>
    </button>
  );
};

export default ThemeSwitcher;
