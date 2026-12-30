// Light/dark theme for the pre-rendered learning pages.
(() => {
  const root = document.documentElement;
  let saved;
  try { saved = localStorage.getItem("ethyne-theme"); } catch {}
  root.dataset.theme = saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  document.addEventListener("click", event => {
    if (!event.target.closest("[data-theme-toggle]")) return;
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("ethyne-theme", root.dataset.theme); } catch {}
  });
})();
