import type { CSSProperties } from "react";

const themes: Record<string, [string, string, string]> = {
  youtube: ["#dc2626", "#fff1f2", "#991b1b"],
  zerodha: ["#387ed1", "#eff6ff", "#17467e"],
  flipkart: ["#2874f0", "#eff6ff", "#17479b"],
  whatsapp: ["#07865a", "#ecfdf5", "#065f46"],
  uber: ["#262626", "#f5f5f5", "#171717"],
  zomato: ["#d53945", "#fff1f2", "#9f1239"],
  netflix: ["#b20710", "#fff1f2", "#8b1018"],
  instagram: ["#a12d72", "#fdf2f8", "#831843"],
};

export function studyTheme(slug: string): CSSProperties {
  const [accent, soft, ink] = themes[slug] ?? ["#4f46e5", "#eef2ff", "#3730a3"];
  return { "--sd-accent": accent, "--sd-soft": soft, "--sd-ink": ink } as CSSProperties;
}
