import React from "react";

type Area = "portfolio" | "playground" | "system-design" | "blog";
const links: { id: Area; label: string; href: string }[] = [
  { id: "portfolio", label: "Portfolio", href: "/" },
  { id: "playground", label: "Playground", href: "/playground" },
  { id: "system-design", label: "System designs", href: "/system-design" },
  { id: "blog", label: "Blog", href: "/blog" },
];

function Mark() {
  return <svg viewBox="0 0 36 36" width="34" height="34" aria-hidden="true">
    <rect width="36" height="36" rx="10" fill="#253b80" />
    <path d="M10 9h17l-3 4H14v3h11l-3 4h-8v3h13l-3 4H10z" fill="#fff" />
  </svg>;
}

export function EthyneHeader({ active }: { active: Area }) {
  const nav = links.map(l => <a key={l.id} href={l.href} aria-current={active === l.id ? "page" : undefined}>{l.label}</a>);
  return <header className="ethyne-header"><div className="ethyne-bar">
    <a className="ethyne-brand" href="/"><Mark /><span>Ethyne</span></a>
    <nav className="ethyne-nav" aria-label="Main navigation">{nav}</nav>
    <details className="ethyne-mobile-nav"><summary>Menu</summary><nav aria-label="Mobile navigation">{nav}</nav></details>
  </div></header>;
}

export function EthyneFooter() {
  return <footer className="ethyne-footer"><div className="ethyne-footer-inner">
    <div><a className="ethyne-brand" href="/"><Mark /><span>Ethyne</span></a><p>Engineering notes and architecture case studies.</p></div>
    <nav aria-label="Footer navigation">{links.map(l => <a key={l.id} href={l.href}>{l.label}</a>)}
      <a href="/privacy.html">Privacy</a><a href="/terms.html">Terms</a><a href="/image-credits.html">Image credits</a>
    </nav>
  </div></footer>;
}
