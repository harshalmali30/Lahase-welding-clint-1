import { createContext, useContext, useLayoutEffect, useMemo, useState } from "react";

const themeContext = createContext(null);
const themeStorageKey = "lahase-welding-theme";

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => (
    window.localStorage.getItem(themeStorageKey) === "dark" ? "dark" : "light"
  ));

  const value = useMemo(() => ({
    theme,
    toggleTheme: () => setTheme((currentTheme) => (
      currentTheme === "light" ? "dark" : "light"
    )),
  }), [theme]);

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    window.localStorage.setItem(themeStorageKey, theme);
  }, [theme]);

  return <themeContext.Provider value={value}>{children}</themeContext.Provider>;
}

export function useTheme() {
  const context = useContext(themeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider.");
  }
  return context;
}
