import type { ThemeMode } from '@/types/theme';

const prefersDark = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-color-scheme: dark)').matches;

export const resolveTheme = (mode: ThemeMode): 'light' | 'dark' => {
  if (mode === 'system') {
    return prefersDark() ? 'dark' : 'light';
  }

  return mode;
};

export const applyThemeClass = (mode: ThemeMode) => {
  const resolved = resolveTheme(mode);
  document.documentElement.classList.toggle('dark', resolved === 'dark');
  return resolved;
};

export const createSystemThemeListener = (mode: ThemeMode, onChange: (variant: 'light' | 'dark') => void) => {
  if (mode !== 'system' || typeof window === 'undefined' || !window.matchMedia) {
    return () => undefined;
  }

  const query = window.matchMedia('(prefers-color-scheme: dark)');
  const listener = (event: MediaQueryListEvent) => onChange(event.matches ? 'dark' : 'light');

  query.addEventListener('change', listener);

  return () => query.removeEventListener('change', listener);
};
