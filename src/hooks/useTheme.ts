import { useCallback, useEffect, useState } from 'react';
import type { Theme } from '../types/theme';
import { applyTheme, getInitialTheme, saveTheme } from '../utils/theme';

interface ThemeState {
  theme: Theme;
  toggleTheme: () => void;
}

/** The active color theme. The choice is saved only after the user toggles it. */
export const useTheme = (): ThemeState => {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    const next = theme === 'dark' ? 'light' : 'dark';
    saveTheme(next);
    setTheme(next);
  }, [theme]);

  return { theme, toggleTheme };
};
