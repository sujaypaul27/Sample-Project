import { useEffect, useState } from 'react';

function getSystemScheme() {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return 'light';
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getStoredScheme() {
  try {
    const value = localStorage.getItem('color-scheme');
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

export function ThemeToggle() {
  const [stored, setStored] = useState(getStoredScheme);
  const [system, setSystem] = useState(getSystemScheme);

  const rendered = stored ?? system;

  useEffect(() => {
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) {
      meta.setAttribute('content', stored ?? 'light dark');
    }
  }, [stored]);

  useEffect(() => {
    if (!window.matchMedia) {
      return undefined;
    }
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    const onMediaChange = (e) => setSystem(e.matches ? 'dark' : 'light');
    mql.addEventListener('change', onMediaChange);

    const onStorage = (e) => {
      if (e.key === 'color-scheme') {
        setStored(e.newValue === 'light' || e.newValue === 'dark' ? e.newValue : null);
      }
    };
    window.addEventListener('storage', onStorage);

    return () => {
      mql.removeEventListener('change', onMediaChange);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const handleToggle = () => {
    const target = rendered === 'dark' ? 'light' : 'dark';
    try {
      if (target === system) {
        localStorage.removeItem('color-scheme');
        setStored(null);
      } else {
        localStorage.setItem('color-scheme', target);
        setStored(target);
      }
    } catch {
      setStored(target === system ? null : target);
    }
  };

  return (
    <button
      type="button"
      className="theme-btn"
      onClick={handleToggle}
      aria-label={rendered === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
      title={rendered === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
    >
      {rendered === 'dark' ? 'Light' : 'Dark'}
    </button>
  );
}
