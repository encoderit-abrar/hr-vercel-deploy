"use client";

import { createContext, useContext, useEffect, useState } from "react";

const THEME_STORAGE_KEY = "app-theme";

export type Theme = "light" | "dark";

type ThemeContextValue = {
  theme: Theme;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

/**
 * Applies `.dark` to `document.body` for as long as this provider is
 * mounted, and removes it on unmount — so navigating away from the
 * admin/tenant layouts (the only places this is mounted) always leaves the
 * public site light, regardless of the stored preference. The class has to
 * live on `body` rather than a nested wrapper: portaled overlays (dialogs,
 * selects, popovers) attach directly to `document.body`, so a wrapper deeper
 * in the tree would never reach them.
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    const initial: Theme =
      stored === "dark" || stored === "light"
        ? stored
        : window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reading persisted preference must happen client-side only, to avoid SSR/client markup mismatch
    setTheme(initial);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("dark", theme === "dark");
    return () => {
      document.body.classList.remove("dark");
    };
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next: Theme = prev === "dark" ? "light" : "dark";
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
      return next;
    });
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return ctx;
}
