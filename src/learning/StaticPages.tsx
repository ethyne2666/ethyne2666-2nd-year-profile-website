import React, { useEffect } from "react";
import { posts, studies, UPDATED } from "./catalog";
import { postBody } from "./markdown";
import { overviews } from "./overviews";
import { postDocs, libraryDocs, studyDocs, type DocLink } from "./docs";
import { EthyneHeader, EthyneFooter } from "./EthyneChrome";
import { LearningHero, TopicArtwork } from "./TopicArtwork";

type Study = (typeof studies)[number];
type Post = (typeof posts)[number];

function Shell({ children, active, document = false }: { children: React.ReactNode; active: "blog" | "system-design" | "playground"; document?: boolean }) {
  return <><EthyneHeader active={active} /><main className={document ? "learn-doc-main" : "learn-frame learn-main"}>{children}</main><EthyneFooter /></>;
}
function Ad({ slot }: { slot?: string }) {
  if (!slot || !/^\d+$/.test(slot)) return null;
  return <aside className="learn-ad" aria-label="Advertisement">
    <p>Advertisement</p>
    <ins className="adsbygoogle" style={{ display: "block" }} data-ad-client="ca-pub-4677263162198463" data-ad-slot={slot} data-ad-format="auto" data-full-width-responsive="true" />
    <script dangerouslySetInnerHTML={{ __html: "(window.adsbygoogle=window.adsbygoogle||[]).push({});" }} />
  </aside>;
}
function DocLinks({ links }: { links: DocLink[] }) {
  return <ul className="doc-links" aria-label="Official documentation">{links.map(d => <li key={d.href}>
    <a href={d.href} rel="noopener" target="_blank"><img src={d.logo} alt="" width="22" height="22" />{d.label}</a></li>)}</ul>;
}
function LibraryHero({ title, description, image, alt }: { title: string; description: string; image: string; alt: string }) {
  return <div className="ethyne-library-hero"><div><p className="ethyne-eyebrow">Engineering library</p>
    <h1>{title}</h1><p>{description}</p><DocLinks links={libraryDocs} /></div>
    <img className="hero-illustration" src={image} alt={alt} width="520" height="360" /></div>;
}
function StudyCard({ item }: { item: Study }) {
  return <a className="learn-card" href={item.path}>
    <TopicArtwork topic={item.design.slug} compact />
    <span className="learn-label">{item.design.chapter === undefined ? "Product study" : "Core concept"}</span>
    <h3>{item.design.title} System Design</h3><p>{item.design.tagline}</p><span className="learn-link">Read case study →</span>
  </a>;
}
function PostCard({ item }: { item: Post }) {
  return <a className="learn-card" href={item.path}><TopicArtwork topic={item.slug} compact /><span className="learn-label">{item.category}</span>
    <h3>{item.title}</h3><p>{item.summary}</p><span className="learn-link">Read article →</span></a>;
}
export function StudyIndex() {
  return <Shell active="system-design">
    <LibraryHero title="System Design Case Studies" image="/learning-art/system-hero.svg" alt="Illustration of clients, servers and databases connected together"
      description="Explore architecture, requirements, capacity calculations, UML classes and trade-offs for familiar products and distributed-system concepts." />
    <section id="core-concepts"><h2>Core concepts</h2><div className="learn-grid">{studies.filter(s => s.design.chapter !== undefined).map(s => <StudyCard key={s.path} item={s} />)}</div></section>
    <section id="products"><h2>Real-world case studies</h2><div className="learn-grid">{studies.filter(s => s.design.chapter === undefined).map(s => <StudyCard key={s.path} item={s} />)}</div></section>
  </Shell>;
}
export function BlogIndex() {
  return <Shell active="blog">
    <LibraryHero title="Technical Blog" image="/learning-art/blog-hero.svg" alt="Illustration of a laptop showing colourful source code"
      description="Practical guides with working code on Java, Spring Boot, data structures, databases, deployment and system design." />
    <section id="articles"><h2>Articles and guides</h2><div className="learn-grid">{posts.map(p => <PostCard key={p.path} item={p} />)}</div></section>
    <section><h2>Explore system designs</h2><p><a href="/system-design">Browse architecture case studies →</a></p></section>
  </Shell>;
}
type Group = { title: string; items: [string, string][] };
function groups(area: "blog" | "system-design"): Group[] {
  if (area === "system-design") return [
    { title: "Core concepts", items: studies.filter(s => s.design.chapter !== undefined).map(s => [s.path, s.design.title]) },
    { title: "Product case studies", items: studies.filter(s => s.design.chapter === undefined).map(s => [s.path, s.design.title]) },
  ];
  return [...new Set(posts.map(p => p.category as string))].map(category => ({ title: category, items: posts.filter(p => p.category === category).map(p => [p.path, p.title.split(":")[0]]) }));
}
function DocLayout({ area, current, entries, children }: { area: "blog" | "system-design"; current: string; entries: [string, string][]; children: React.ReactNode }) {
  useEffect(() => {
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    const modulePath = "/reading-navigation.js";
    void import(/* @vite-ignore */ modulePath).then((module: { bindReadingNavigation: () => () => void }) => {
      if (!cancelled) cleanup = module.bindReadingNavigation();
    });
    return () => { cancelled = true; cleanup?.(); };
  }, [current]);
  const tree = <><p className="doc-label">{area === "blog" ? "Technical blog" : "System design"}</p><nav aria-label="All guides">
    {groups(area).map(g => <details key={g.title} open={g.items.some(([href]) => href === current) || area === "system-design"}><summary>{g.title}</summary>
      <ul>{g.items.map(([href, label]) => <li key={href}><a href={href} aria-current={href === current ? "page" : undefined}>{label}</a></li>)}</ul></details>)}
  </nav></>;
  const toc = <><p className="doc-label">On this page</p><nav aria-label="Table of contents">{entries.map(([id, heading]) => <a key={id} data-reading-target={id} href={`#${id}`}>{heading}</a>)}</nav></>;
  return <div className="learn-reading">
    <aside className="learn-sidebar">
      <div className="doc-panel" data-lenis-prevent>{tree}</div>
      <details className="doc-mobile"><summary>Browse guides and sections</summary><div className="doc-panel" data-lenis-prevent><div className="doc-inline-toc">{toc}</div>{tree}</div></details>
    </aside>
    <article>{children}<Pager area={area} current={current} /></article>
    <div className="doc-rail"><div className="doc-panel" data-lenis-prevent>{toc}</div></div>
  </div>;
}
function Pager({ area, current }: { area: "blog" | "system-design"; current: string }) {
  const all = groups(area).flatMap(g => g.items);
  const i = all.findIndex(([href]) => href === current);
  return <nav className="doc-pager" aria-label="Previous and next">
    {i > 0 && <a href={all[i - 1][0]}><small>← Previous</small>{all[i - 1][1]}</a>}
    {i < all.length - 1 && <a className="next" href={all[i + 1][0]}><small>Next →</small>{all[i + 1][1]}</a>}
  </nav>;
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
  const entries: [string, string][] = [["requirements", "Requirements"], ["capacity", "Capacity planning"], ["architecture", "Architecture"], ["classes", "UML associations"], ["entities", "Entity catalog"], ["interfaces", "Interfaces"], ["patterns", "Design patterns"], ["further-reading", "Further reading"], ["related", "Related studies"]];
  const product = design.chapter === undefined;
  return <Shell active={product ? "playground" : "system-design"} document><DocLayout area="system-design" current={item.path} entries={entries}>
      <LearningHero topic={design.slug} label={<><a href={product ? "/playground" : "/system-design"}>{product ? "Playground" : "System designs"}</a> / Case study</>} title={item.title} description={item.description}>
        <p className="ethyne-byline">Engineering notes by Charan Kumar</p></LearningHero>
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
        <figure className="learn-visual"><TopicArtwork topic={design.slug} /><figcaption>Conceptual workflow overview · Detailed flows follow below.</figcaption></figure>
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
      <section id="further-reading"><h2>Further reading</h2><p>These are illustrative architectures and schemas. Product internals may differ.</p>
        <p><a href="https://github.com/liquidslr/system-design-notes">System design notes</a>{design.slug === "youtube" && <> · <a href="https://cloud.google.com/architecture/architecture-for-video-on-demand">Video architecture on Google Cloud</a></>}</p>
        <DocLinks links={studyDocs} />
      </section>
      <section id="related"><h2>Related studies</h2><ul>{studies.filter(s => s.path !== item.path && (s.design.chapter === undefined) === (design.chapter === undefined)).slice(0, 5).map(s => <li key={s.path}><a href={s.path}>{s.design.title} System Design</a></li>)}</ul>
        <p><a href={product ? "/playground" : "/system-design"}>{product ? "All product case studies" : "All core concepts"} →</a></p></section>
    </DocLayout>
  </Shell>;
}
export function BlogPage({ item, slot }: { item: Post; slot?: string }) {
  const { sections, minutes } = postBody(item.slug);
  const intro = overviews[item.slug];
  return <Shell active="blog" document><DocLayout area="blog" current={item.path} entries={[
      ["overview", "Overview"],
      ...sections.map((s): [string, string] => [s.id, s.heading]),
      ["documentation", "Official documentation"],
      ["related", "More technical notes"],
    ]}>
      <LearningHero topic={item.slug} label={<><a href="/blog">Blog</a> / {item.category}</>} title={item.title} description={item.summary}>
        <p className="ethyne-byline">By Charan Kumar · {minutes} min read · Updated <time dateTime={UPDATED}>30 December 2026</time></p></LearningHero>
      <section id="overview"><h2>Overview</h2><p>{intro.text}</p><h3>What you will learn</h3><ul>{intro.learn.map(t => <li key={t}>{t}</li>)}</ul></section>
      {sections.map((s, i) => <React.Fragment key={s.id}>
        <section id={s.id}><h2>{s.heading}</h2><div className="prose" dangerouslySetInnerHTML={{ __html: s.html }} /></section>
        {i === 1 && <Ad slot={slot} />}
      </React.Fragment>)}
        <section id="documentation"><h2>Official documentation</h2><p>Check the current reference before using these examples in production.</p><DocLinks links={postDocs[item.slug] ?? []} /></section>
        <section id="related"><h2>More technical notes</h2><div className="learn-grid">{[...posts.filter(p => p.category === item.category && p.path !== item.path), ...posts.filter(p => p.category !== item.category)].slice(0, 3).map(p => <PostCard key={p.path} item={p} />)}</div>
          <p><a href="/blog">All blog posts →</a> · <a href="/system-design">System designs →</a></p></section>
    </DocLayout>
  </Shell>;
}
export function LegalPage({ html }: { html: string }) {
  return <><EthyneHeader active="legal" /><main className="learn-frame"><article className="legal" dangerouslySetInnerHTML={{ __html: html }} /></main><EthyneFooter /></>;
}
