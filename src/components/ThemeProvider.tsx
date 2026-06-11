import { createContext, useContext, useState, useEffect, useCallback } from 'react';

interface TransitionOrigin {
  x: number;
  y: number;
}

interface ThemeContextType {
  isDark: boolean;
  toggleTheme: (origin?: TransitionOrigin) => void;
  isTransitioning: boolean;
  transitionOrigin: { x: string; y: string } | null;
  transitionTargetIsDark: boolean | null;
}

const ThemeContext = createContext<ThemeContextType>({
  isDark: true,
  toggleTheme: () => {},
  isTransitioning: false,
  transitionOrigin: null,
  transitionTargetIsDark: null,
});

export function useTheme() {
  return useContext(ThemeContext);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [isDark, setIsDark] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionOrigin, setTransitionOrigin] = useState<{ x: string; y: string } | null>(null);
  const [transitionTargetIsDark, setTransitionTargetIsDark] = useState<boolean | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'light') {
      setIsDark(false);
    } else if (saved === 'dark') {
      setIsDark(true);
    } else {
      setIsDark(true);
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.remove('light');
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = useCallback((origin?: TransitionOrigin) => {
    if (isTransitioning) return;

    const x = origin ? `${origin.x}px` : '50%';
    const y = origin ? `${origin.y}px` : '50%';
    const nextIsDark = !isDark;

    setTransitionOrigin({ x, y });
    setTransitionTargetIsDark(nextIsDark);
    setIsTransitioning(true);

    setTimeout(() => {
      setIsDark(nextIsDark);
    }, 320);

    setTimeout(() => {
      setIsTransitioning(false);
      setTransitionOrigin(null);
      setTransitionTargetIsDark(null);
    }, 820);
  }, [isDark, isTransitioning]);

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme, isTransitioning, transitionOrigin, transitionTargetIsDark }}>
      {children}
    </ThemeContext.Provider>
  );
}
