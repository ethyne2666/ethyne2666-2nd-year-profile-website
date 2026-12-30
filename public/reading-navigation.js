/** Keep the document navigation in sync with the visible section. */
export function bindReadingNavigation() {
  const links = [...document.querySelectorAll("[data-reading-target]")];
  if (!links.length) return () => {};
  const sections = [...new Set(links.map(link => link.dataset.readingTarget))]
    .map(id => document.getElementById(id)).filter(Boolean);
  let frame = 0;
  const update = () => {
    frame = 0;
    const offset = (document.querySelector(".ethyne-header")?.getBoundingClientRect().height || 72) + 36;
    let current = sections[0];
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= offset) current = section;
    }
    if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3) {
      current = sections[sections.length - 1];
    }
    for (const link of links) {
      if (link.dataset.readingTarget === current?.id) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
    const active = document.querySelector('.learn-sidebar > .learn-toc [aria-current="location"]');
    const panel = active?.closest(".learn-toc");
    if (panel?.clientHeight) {
      const linkBox = active.getBoundingClientRect();
      const panelBox = panel.getBoundingClientRect();
      if (linkBox.bottom > panelBox.bottom) panel.scrollTop += linkBox.bottom - panelBox.bottom + 12;
      else if (linkBox.top < panelBox.top) panel.scrollTop -= panelBox.top - linkBox.top + 12;
    }
  };
  const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
  const closeMenu = event => {
    const link = event.target.closest("[data-reading-target]");
    if (link) link.closest("details")?.removeAttribute("open");
    schedule();
  };
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  window.addEventListener("hashchange", schedule);
  document.addEventListener("click", closeMenu);
  update();
  return () => {
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
    window.removeEventListener("hashchange", schedule);
    document.removeEventListener("click", closeMenu);
    if (frame) cancelAnimationFrame(frame);
  };
}

/** Copy a code block to the clipboard. */
export function bindCopyButtons() {
  const copy = async event => {
    const button = event.target.closest("[data-copy]");
    if (!button) return;
    try {
      await navigator.clipboard.writeText(button.closest(".code-block").querySelector("code").textContent);
      button.textContent = "Copied";
    } catch {
      button.textContent = "Press Ctrl+C";
    }
    setTimeout(() => { button.textContent = "Copy"; }, 1600);
  };
  document.addEventListener("click", copy);
  return () => document.removeEventListener("click", copy);
}
