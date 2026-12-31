// Theme, sidebar and feed controls for the blog, system design, playground and legal pages.
(() => {
  if (window.ethyneUI) return;
  window.ethyneUI = true;
  const root = document.documentElement;
  const read = key => { try { return localStorage.getItem(key); } catch { return null; } };
  const save = (key, value) => { try { localStorage.setItem(key, value); } catch {} };
  for (const side of ["left", "right"]) if (read("ethyne-" + side) === "closed") root.setAttribute("data-" + side, "closed");

  let category = "all";
  const filter = () => {
    const query = (document.querySelector("[data-search]")?.value || "").trim().toLowerCase();
    let shown = 0;
    for (const item of document.querySelectorAll("[data-item]")) {
      item.hidden = !((category === "all" || item.dataset.category === category) && item.dataset.text.includes(query));
      if (!item.hidden) shown++;
    }
    const empty = document.querySelector("[data-empty]");
    if (empty) empty.hidden = shown > 0;
  };

  document.addEventListener("click", event => {
    if (event.target.closest("[data-theme-toggle]")) {
      root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
      save("ethyne-theme", root.dataset.theme);
    }
    const panel = event.target.closest("[data-panel-toggle]");
    if (panel) {
      const attribute = "data-" + panel.dataset.panelToggle;
      const closed = root.getAttribute(attribute) !== "closed";
      if (closed) root.setAttribute(attribute, "closed"); else root.removeAttribute(attribute);
      save("ethyne-" + panel.dataset.panelToggle, closed ? "closed" : "open");
    }
    const chip = event.target.closest("[data-filter]");
    if (chip) {
      category = chip.dataset.filter;
      for (const other of document.querySelectorAll("[data-filter]")) other.setAttribute("aria-pressed", String(other.dataset.filter === category));
      filter();
    }
  });
  document.addEventListener("input", event => { if (event.target.matches("[data-search]")) filter(); });
  // A newly opened feed starts unfiltered.
  window.ethyneResetFilter = () => { category = "all"; };
})();
