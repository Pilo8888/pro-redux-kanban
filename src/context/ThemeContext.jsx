import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';

const STORAGE_KEY = 'redux-kanban:theme';

const ThemeContext = createContext(null);

function themeReducer(theme, action) {
  switch (action.type) {
    case 'toggle':
      return theme === 'light' ? 'dark' : 'light';
    case 'set':
      return action.theme;
    default:
      throw new Error(`Unknown theme action: ${action.type}`);
  }
}

function getInitialTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function ThemeProvider({ children }) {
  const [theme, dispatch] = useReducer(themeReducer, undefined, getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
    }
  }, [theme]);

  const value = useMemo(
    () => ({
      theme,
      toggleTheme: () => dispatch({ type: 'toggle' }),
      setTheme: (newTheme) => dispatch({ type: 'set', theme: newTheme }),
    }),
    [theme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used inside <ThemeProvider>');
  }
  return context;
}
