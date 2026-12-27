
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { ThemeProvider } from "styled-components";

const lightTheme = {
  mode: "light",
  colors: {
    text: "#20202c",
    textHeading: "#20202c",
    muted: "#94a6be",
    background: "#eaebf0",
    surface: "#ffffff",
    border: "#d4dbe5",
    accent: "#565eef",
    accentHover: "#33399b",
    columnBackground: "#f1f2f6",
    shadow: "0 4px 12px rgba(0, 0, 0, .06)",
  },
};

const darkTheme = {
  mode: "dark",
  colors: {
    text: "#e8eaf0",
    textHeading: "#f3f5f9",
    muted: "#a6adbb",
    background: "#15151c",
    surface: "#20202b",
    border: "#383846",
    accent: "#7c83ff",
    accentHover: "#969bff",
    columnBackground: "#252532",
    shadow: "0 4px 18px rgba(0, 0, 0, .18)",
  },
};

const ThemeModeContext = createContext(null);

function getInitialTheme() {
  try {
    return localStorage.getItem("theme") === "dark";
  } catch {
    return false;
  }
}

export function AppThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(getInitialTheme);

  const theme = useMemo(
    () => (isDark ? darkTheme : lightTheme),
    [isDark]
  );

  useEffect(() => {
    document.body.classList.toggle("dark-theme", isDark);

    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {
      // Приложение продолжит работать, даже если хранилище недоступно.
    }
  }, [isDark]);

  const contextValue = useMemo(
    () => ({
      isDark,
      setIsDark,
      toggleTheme: () => setIsDark((current) => !current),
    }),
    [isDark]
  );

  return (
    <ThemeModeContext.Provider value={contextValue}>
      <ThemeProvider theme={theme}>
        {children}
      </ThemeProvider>
    </ThemeModeContext.Provider>
  );
}

export function useThemeMode() {
  const context = useContext(ThemeModeContext);

  if (!context) {
    throw new Error(
      "useThemeMode должен использоваться внутри AppThemeProvider"
    );
  }

  return context;
}
