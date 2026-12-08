import type { Theme } from '../types/theme';

// Keep in sync with the inline script in index.html, which applies the theme before the first paint.
export const THEME_STORAGE_KEY = 'theme';

const isTheme = (value: unknown): value is Theme => value === 'light' || value === 'dark';

const readSavedTheme = (): Theme | null => {
  try {
    const value = localStorage.getItem(THEME_STORAGE_KEY);
    return isTheme(value) ? value : null;
  } catch {
    // Storage can be blocked (e.g. privacy settings).
    return null;
  }
};

/** The saved choice, otherwise the OS preference. */
export const getInitialTheme = (): Theme =>
  readSavedTheme() ?? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

export const applyTheme = (theme: Theme): void => {
  document.documentElement.dataset.theme = theme;
};

export const saveTheme = (theme: Theme): void => {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage can be blocked: the theme still applies for this visit.
  }
};
