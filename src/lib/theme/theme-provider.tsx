"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";

export const THEME_STORAGE_KEY = "atitudinal:theme";

export type Theme = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";

type ThemeContextValue = {
  theme: Theme;
  resolvedTheme: ResolvedTheme;
  setTheme: (theme: Theme) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);
const ouvintes = new Set<() => void>();

function notificarTema(): void {
  ouvintes.forEach((fn) => fn());
}

function temaValido(valor: string | null): valor is Theme {
  return valor === "light" || valor === "dark" || valor === "system";
}

function lerTemaSalvo(): Theme {
  try {
    const salvo = window.localStorage.getItem(THEME_STORAGE_KEY);
    return temaValido(salvo) ? salvo : "system";
  } catch {
    return "system";
  }
}

function sistemaPrefereEscuro(): boolean {
  try {
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  } catch {
    return false;
  }
}

function inscreverTema(aoMudar: () => void): () => void {
  ouvintes.add(aoMudar);

  const aoAlterarStorage = (ev: StorageEvent) => {
    if (ev.key === null || ev.key === THEME_STORAGE_KEY) {
      aoMudar();
    }
  };

  window.addEventListener("storage", aoAlterarStorage);

  return () => {
    ouvintes.delete(aoMudar);
    window.removeEventListener("storage", aoAlterarStorage);
  };
}

function inscreverPreferenciaSistema(aoMudar: () => void): () => void {
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  media.addEventListener("change", aoMudar);
  return () => media.removeEventListener("change", aoMudar);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore<Theme>(
    inscreverTema,
    lerTemaSalvo,
    () => "system",
  );

  const prefereEscuro = useSyncExternalStore<boolean>(
    inscreverPreferenciaSistema,
    sistemaPrefereEscuro,
    () => false,
  );

  const resolvedTheme: ResolvedTheme =
    theme === "system" ? (prefereEscuro ? "dark" : "light") : theme;

  useEffect(() => {
    const root = document.documentElement;
    if (root.getAttribute("data-theme") === resolvedTheme) {
      return;
    }

    root.setAttribute("data-theme-switching", "");
    root.setAttribute("data-theme", resolvedTheme);
    void window.getComputedStyle(root).backgroundColor;

    const frame = window.requestAnimationFrame(() => {
      root.removeAttribute("data-theme-switching");
    });

    return () => {
      window.cancelAnimationFrame(frame);
      root.removeAttribute("data-theme-switching");
    };
  }, [resolvedTheme]);

  const setTheme = useCallback((proximo: Theme): void => {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, proximo);
    } catch {
      // ignora se o navegador bloquear localStorage
    }
    notificarTema();
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, resolvedTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme precisa estar dentro de ThemeProvider");
  }
  return ctx;
}
