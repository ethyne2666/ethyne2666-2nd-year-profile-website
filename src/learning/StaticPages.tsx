import React from "react";
import { posts, studies } from "./catalog";
import { examples } from "./examples";

type Study = (typeof studies)[number];
type Post = (typeof posts)[number];

function Header() {
  return <header className="learn-header"><div className="learn-frame">
    <a className="learn-name" href="/">Charan Kumar</a>
    <nav aria-label="Learning navigation"><a href="/system-design">System designs</a><a href="/blog">Blog</a><a href="/playground">Playground</a></nav>
  </div></header>;
}
function Footer() {
  return <footer className="learn-footer"><div className="learn-frame">
    <span>Charan Kumar · Engineering notes</span>
    <nav aria-label="Footer"><a href="/">Portfolio</a><a href="/privacy.html">Privacy Policy</a><a href="/terms.html">Terms of Use</a></nav>
  </div></footer>;
}
function Shell({ children }: { children: React.ReactNode }) {
  return <><Header /><main className="learn-frame learn-main">{children}</main><Footer /></>;
}
function Ad({ slot }: { slot?: string }) {
  if (!slot || !/^\d+$/.test(slot)) return null;
  return <aside className="learn-ad" aria-label="Advertisement">
    <p>Advertisement</p>
    <ins className="adsbygoogle" style={{ display: "block" }} data-ad-client="ca-pub-4677263162198463" data-ad-slot={slot} data-ad-format="auto" data-full-width-responsive="true" />
    <script dangerouslySetInnerHTML={{ __html: "(window.adsbygoogle=window.adsbygoogle||[]).push({});" }} />
  </aside>;
}
function StudyCard({ item }: { item: Study }) {
  const logo = ["youtube", "zerodha", "flipkart", "whatsapp", "uber", "zomato", "netflix", "instagram"].includes(item.design.slug);
  return <a className="learn-card" href={item.path}>
    <span className="learn-label">{item.design.chapter === undefined ? "Product study" : "Core concept"}</span>
    {logo && <img className="learn-logo" src={`/brand-logos/${item.design.slug}.svg`} alt="" width="40" height="40" />}
    <h3>{item.design.title} System Design</h3><p>{item.design.tagline}</p><span className="learn-link">Read case study →</span>
  </a>;
}
function PostCard({ item }: { item: Post }) {
  return <a className="learn-card" href={item.path}><span className="learn-label">{item.category}</span>
    <h3>{item.title}</h3><p>{item.summary}</p><span className="learn-link">Read article →</span></a>;
}
export function StudyIndex() {
  return <Shell><div className="learn-intro"><p className="learn-label">Engineering library</p>
    <h1>System Design Case Studies</h1>
    <p>Explore architecture, requirements, capacity calculations, UML classes and trade-offs for familiar products and distributed-system concepts.</p>
  </div>
    <section><h2>Product architectures</h2><div className="learn-grid">{studies.filter(s => s.design.chapter === undefined).map(s => <StudyCard key={s.path} item={s} />)}</div></section>
    <section><h2>Core concepts</h2><div className="learn-grid">{studies.filter(s => s.design.chapter !== undefined).map(s => <StudyCard key={s.path} item={s} />)}</div></section>
  </Shell>;
}
export function BlogIndex() {
  return <Shell><div className="learn-intro"><p className="learn-label">Engineering library</p>
    <h1>Technical Blog</h1><p>Practical notes on Java, Spring Boot, data structures, databases, deployment and system design.</p>
  </div><div className="learn-grid">{posts.map(p => <PostCard key={p.path} item={p} />)}</div>
    <section><h2>Explore system designs</h2><p><a href="/system-design">Browse architecture case studies →</a></p></section>
  </Shell>;
}
function Toc({ entries }: { entries: [string, string][] }) {
  return <nav className="learn-toc" aria-label="Table of contents"><strong>On this page</strong>
    {entries.map(([id, title]) => <a key={id} href={`#${id}`}>{title}</a>)}</nav>;
}
const fmt = (n: number) => new Intl.NumberFormat("en-US", { maximumFractionDigits: 6 }).format(n);
function UmlDiagram({ item }: { item: Study }) {
  const models = item.study.models;
  const positions = new Map(models.map((m, i) => [m.name, { x: 18 + (i % 3) * 294, y: 20 + Math.floor(i / 3) * 104 }]));
  return <div className="learn-uml">
    <svg viewBox={`0 0 900 ${Math.ceil(models.length / 3) * 104 + 12}`} role="img" aria-label="Conceptual UML class diagram. Associations and attributes follow in text.">
      {item.study.relations.map(([from, , to], i) => {
        const a = positions.get(from), b = positions.get(to);
        if (!a || !b) return null;
        return <path key={i} d={`M ${a.x + 138} ${a.y + 56} L ${a.x + 138} ${a.y + 76} L ${b.x + 138} ${b.y - 8} L ${b.x + 138} ${b.y}`} fill="none" stroke="#688579" strokeWidth="1.5" />;
      })}
      {models.map(m => {
        const { x, y } = positions.get(m.name)!;
        return <g key={m.name}><rect x={x} y={y} width="276" height="56" rx="8" fill="#fff" stroke="#376a55" />
          <text x={x + 138} y={y + 20} textAnchor="middle" fill="#51645a" fontSize="12">«entity»</text>
          <text x={x + 138} y={y + 41} textAnchor="middle" fill="#173a2d" fontSize="17" fontWeight="600">{m.name}</text></g>;
      })}
    </svg>
  </div>;
}
export function StudyPage({ item, slot }: { item: Study; slot?: string }) {
  const { study, design, requirements } = item;
  const entries: [string, string][] = [["requirements", "Requirements"], ["capacity", "Capacity planning"], ["architecture", "Architecture"], ["classes", "UML associations"], ["entities", "Entity catalog"], ["interfaces", "Interfaces"], ["patterns", "Design patterns"]];
  return <Shell><div className="learn-intro"><p className="learn-label"><a href="/system-design">System designs</a> / Case study</p>
    <h1>{item.title}</h1><p>{item.description}</p><p className="learn-byline">Engineering notes by Charan Kumar</p>
  </div>
    <div className="learn-reading"><Toc entries={entries} /><article>
      <section id="requirements"><h2>Requirements</h2><h3>Functional</h3>
        <ul>{(study.requirements?.functional ?? requirements?.functional ?? design.requirements).map(t => <li key={t}>{t}</li>)}</ul>
        <h3>Non-functional</h3><ul>{(study.requirements?.quality ?? requirements?.quality ?? design.good).map(t => <li key={t}>{t}</li>)}</ul>
      </section>
      <Ad slot={slot} />
      <section id="capacity"><h2>Back-of-the-envelope calculations</h2><p>{study.assumptions}</p>
        {design.slug === "youtube" && <p>YouTube reported over 70 billion daily Shorts views in February 2024. At that lower bound, 70 billion ÷ 86,400 is about 810,185 views per second. This public figure is separate from the hypothetical workload below. <a href="https://blog.youtube/inside-youtube/2024-letter-from-neal/">YouTube’s report</a></p>}
        <dl className="learn-calcs">{study.calculations.map(c => <div key={c.label}><dt>{c.label}</dt><dd><code>{c.formula}</code><strong>{fmt(c.value)} {c.unit}</strong></dd></div>)}</dl>
        <p>Figures are illustrative planning estimates. Decimal units are used. Measure actual traffic before provisioning.</p>
      </section>
      <section id="architecture"><h2>Architecture and workflows</h2>
        {design.slug === "youtube" && <p>A rendition is one encoded version of a video, such as 720p at a given bitrate.</p>}
        {study.workflows.map(w => <div key={w.name}><h3>{w.name}</h3><p className="learn-flow">{w.steps.join(" → ")}</p><p>{w.detail}</p></div>)}
      </section>
      <section id="classes"><h2>UML associations</h2><p>Conceptual class relationships and multiplicities for this proposed design.</p>
        <UmlDiagram item={item} />
        <ul className="learn-relations">{study.relations.map(([a, count, b]) => <li key={a + count + b}><strong>{a}</strong> {count} <strong>{b}</strong></li>)}</ul>
      </section>
      <Ad slot={slot} />
      <section id="entities"><h2>Entity catalog</h2><div className="learn-entities">{study.models.map(m => <table key={m.name}>
        <caption>{m.name}</caption><thead><tr><th scope="col">Attribute</th><th scope="col">Type</th></tr></thead>
        <tbody>{m.fields.map(f => { const [name, ...type] = f.split(":"); return <tr key={f}><td>{name}</td><td>{type.join(":").trim()}</td></tr>; })}</tbody>
      </table>)}</div></section>
      <section id="interfaces"><h2>Proposed interfaces</h2>{item.interfaces.map(i => <div key={i.operation}><h3><code>{i.operation}</code></h3><p>{i.behavior}</p></div>)}</section>
      <section id="patterns"><h2>Design patterns and trade-offs</h2>{study.patterns.map(p => <div key={p.name}><h3>{p.name}</h3><p>{p.use}</p><p>Trade-off · {p.tradeoff}</p></div>)}</section>
      <section><h2>Further reading</h2><p>These are illustrative architectures and schemas. Product internals may differ.</p>
        <p><a href="https://github.com/liquidslr/system-design-notes">System design notes</a>{design.slug === "youtube" && <> · <a href="https://cloud.google.com/architecture/architecture-for-video-on-demand">Video architecture on Google Cloud</a></>}</p>
      </section>
      <section><h2>Related studies</h2><ul>{studies.filter(s => s.path !== item.path).slice(0, 5).map(s => <li key={s.path}><a href={s.path}>{s.design.title} System Design</a></li>)}</ul>
        <p><a href="/system-design">All system designs →</a></p></section>
    </article></div>
  </Shell>;
}
export function BlogPage({ item, slot }: { item: Post; slot?: string }) {
  const example = examples[item.slug];
  return <Shell><div className="learn-intro"><p className="learn-label"><a href="/blog">Blog</a> / {item.category}</p>
    <h1>{item.title}</h1><p>{item.summary}</p><p className="learn-byline">Engineering notes by Charan Kumar</p></div>
    <div className="learn-reading"><Toc entries={[
      ...item.sections.map((s, i): [string, string] => [`section-${i}`, s.heading]),
      ...(example ? [["example", example.title] as [string, string]] : []),
    ]} />
      <article>{item.sections.map((s, i) => <React.Fragment key={s.heading}>
        <section id={`section-${i}`}><h2>{s.heading}</h2><p>{s.text}</p></section>
        {i === 1 && <Ad slot={slot} />}
      </React.Fragment>)}
        {example && <section id="example"><h2>{example.title}</h2><p>Example · {example.language}</p><pre className="learn-code"><code>{example.code}</code></pre>
          <p>Reference · <a href={example.reference}>{example.source}</a></p></section>}
        <section><h2>More technical notes</h2><ul>{posts.filter(p => p.path !== item.path).slice(0, 5).map(p => <li key={p.path}><a href={p.path}>{p.title}</a></li>)}</ul>
          <p><a href="/blog">All blog posts →</a> · <a href="/system-design">System designs →</a></p></section>
      </article></div>
  </Shell>;
}
