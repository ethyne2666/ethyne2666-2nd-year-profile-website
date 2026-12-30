import { useLayoutEffect } from "react";

const KEY = "ethyne-theme";
const stored = () => { try { return localStorage.getItem(KEY); } catch { return null; } };

/** Theme for learning and playground routes. Removed on leave so the homepage is untouched. */
export function useTheme() {
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = stored() ?? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const toggle = (event: MouseEvent) => {
      if (!(event.target as Element).closest("[data-theme-toggle]")) return;
      root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
      try { localStorage.setItem(KEY, root.dataset.theme); } catch { /* storage blocked */ }
    };
    document.addEventListener("click", toggle);
    return () => { document.removeEventListener("click", toggle); delete root.dataset.theme; };
  }, []);
}
