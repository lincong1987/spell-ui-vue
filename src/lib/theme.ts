import { computed, ref } from "vue";

export type Theme = "dark" | "light";

const STORAGE_KEY = "spell-theme";

function initialTheme(): Theme {
  if (typeof document === "undefined") return "dark";
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "dark" || saved === "light") return saved;
  } catch {
    // storage can be unavailable in private modes
  }
  return "dark";
}

export const theme = ref<Theme>(initialTheme());

function applyTheme(value: Theme) {
  if (typeof document !== "undefined") {
    document.documentElement.classList.toggle("dark", value === "dark");
  }
}

applyTheme(theme.value);

export function setTheme(value: Theme) {
  theme.value = value;
  applyTheme(value);
  try {
    localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // ignore storage errors
  }
}

export function toggleTheme() {
  setTheme(theme.value === "dark" ? "light" : "dark");
}

export const isDark = computed(() => theme.value === "dark");

/** Shared theme state used by the gallery shell and theme-aware components. */
export function useThemeMode() {
  return { theme, isDark, setTheme, toggleTheme };
}
