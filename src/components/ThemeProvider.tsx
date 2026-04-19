import { createContext, useContext, useEffect, useState, ReactNode, useCallback } from "react";

type Theme = "light" | "dark";
interface Ctx {
  theme: Theme;
  toggle: () => void;
  isTransitioning: boolean;
}

const ThemeContext = createContext<Ctx>({ theme: "light", toggle: () => {}, isTransitioning: false });

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === "undefined") return "light";
    const stored = localStorage.getItem("theme");
    return (stored === "dark" ? "dark" : "light");
  });
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggle = useCallback(() => {
    setIsTransitioning(true);
    // Delay theme swap slightly so the petal burst covers the transition
    setTimeout(() => {
      setTheme((t) => (t === "light" ? "dark" : "light"));
    }, 350);
    setTimeout(() => setIsTransitioning(false), 1400);
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggle, isTransitioning }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
