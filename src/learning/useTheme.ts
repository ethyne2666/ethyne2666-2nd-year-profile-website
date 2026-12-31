import { useLayoutEffect } from "react";

const stored = () => { try { return localStorage.getItem("ethyne-theme"); } catch { return null; } };

/** Theme for learning and playground routes. Removed on leave so the homepage is untouched. */
export function useTheme() {
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = stored() === "dark" ? "dark" : "light";
    (window as Window & { ethyneResetFilter?: () => void }).ethyneResetFilter?.();
    if (!document.querySelector('script[src="/ui.js"]')) {
      const script = document.createElement("script");
      script.src = "/ui.js";
      document.head.appendChild(script);
    }
    return () => { delete root.dataset.theme; };
  }, []);
}
