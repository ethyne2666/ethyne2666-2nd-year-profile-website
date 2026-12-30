import React from "react";
import { Github, Linkedin, Mail, Moon, Sun, Youtube } from "lucide-react";

type Area = "portfolio" | "playground" | "system-design" | "blog" | "legal";
type Link = [string, string];
const links: { id: Area; label: string; href: string }[] = [
  { id: "portfolio", label: "Portfolio", href: "/" },
  { id: "playground", label: "Playground", href: "/playground" },
  { id: "system-design", label: "System designs", href: "/system-design" },
  { id: "blog", label: "Blog", href: "/blog" },
];
const columns: { title: string; links: Link[] }[] = [
  { title: "Guides", links: [["Java Collections", "/blog/java-collections-guide"], ["Java Streams", "/blog/java-streams-explained"], ["Spring Boot Microservices", "/blog/spring-boot-microservices"], ["Docker for Beginners", "/blog/docker-for-beginners"], ["Database Indexes", "/blog/database-indexes-explained"], ["All articles", "/blog"]] },
  { title: "System design", links: [["URL Shortener", "/system-design/url-shortener"], ["Chat System", "/system-design/chat-system"], ["News Feed", "/system-design/news-feed"], ["YouTube", "/system-design/youtube"], ["WhatsApp", "/system-design/whatsapp"], ["All case studies", "/system-design"]] },
  { title: "References", links: [["Java API", "https://docs.oracle.com/en/java/javase/21/docs/api/"], ["Spring Framework", "https://docs.spring.io/spring-framework/reference/index.html"], ["Docker Docs", "https://docs.docker.com/"], ["PostgreSQL", "https://www.postgresql.org/docs/current/"], ["MDN Web Docs", "https://developer.mozilla.org/"], ["React", "https://react.dev/learn"]] },
  { title: "Legal", links: [["Terms and Conditions", "/terms.html"], ["Privacy Policy", "/privacy.html"], ["Ad settings", "https://adssettings.google.com/"], ["Contact", "mailto:ece24123@iiitkalyani.ac.in"]] },
];

function Brand() {
  return <a className="ethyne-brand" href="/"><img className="ethyne-mark" src="/ethyne-mark.png" alt="" width="36" height="36" /><span>Ethyne</span></a>;
}

export function EthyneHeader({ active }: { active: Area }) {
  return <header className="ethyne-header"><div className="ethyne-bar">
    <Brand />
    <nav className="ethyne-nav" aria-label="Main navigation">{links.map(l => <a key={l.id} href={l.href} aria-current={active === l.id ? "page" : undefined}>{l.label}</a>)}</nav>
    <button type="button" className="theme-toggle" data-theme-toggle aria-label="Switch between light and dark theme" title="Light or dark theme">
      <Moon className="icon-moon" size={18} /><Sun className="icon-sun" size={18} />
    </button>
  </div></header>;
}

export function EthyneFooter() {
  return <footer className="ethyne-footer">
    <div className="ethyne-footer-grid">
      <div className="ethyne-footer-about"><Brand />
        <p>Engineering notes and architecture case studies by Charan Kumar, an ECE student at IIIT Kalyani.</p>
        <div className="ethyne-social">
          <a href="https://github.com/ethyne2666" aria-label="GitHub"><Github size={18} /></a>
          <a href="https://www.linkedin.com/in/charan-kumar-ab5568311" aria-label="LinkedIn"><Linkedin size={18} /></a>
          <a href="https://www.youtube.com/@charankumar-c1c" aria-label="YouTube"><Youtube size={18} /></a>
          <a href="mailto:ece24123@iiitkalyani.ac.in" aria-label="Email"><Mail size={18} /></a>
        </div>
      </div>
      {columns.map(c => <nav key={c.title} aria-label={c.title}><h2>{c.title}</h2><ul>{c.links.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}</ul></nav>)}
    </div>
    <div className="ethyne-footer-base">
      <p>© 2026 Charan Kumar. Educational content, provided as is. Product names and logos belong to their owners; no affiliation is implied.</p>
      <a href="#top">Back to top ↑</a>
    </div>
  </footer>;
}
