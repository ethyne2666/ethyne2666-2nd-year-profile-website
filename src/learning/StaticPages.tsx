import React, { useEffect } from "react";
import { posts, studies, UPDATED } from "./catalog";
import { postBody } from "./markdown";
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
function Toc({ entries, area, title, product = false }: { entries: [string, string][]; area: "blog" | "system-design"; title: string; product?: boolean }) {
  useEffect(() => {
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    const modulePath = "/reading-navigation.js";
    void import(/* @vite-ignore */ modulePath).then((module: { bindReadingNavigation: () => () => void }) => {
      if (!cancelled) cleanup = module.bindReadingNavigation();
    });
    return () => { cancelled = true; cleanup?.(); };
  }, []);
  const contents = <><a className="learn-toc-back" href={product ? "/playground" : `/${area}`}>← {product ? "Playground" : area === "blog" ? "Technical Blog" : "System Designs"}</a>
    <strong className="learn-toc-title">{title}</strong><span className="learn-toc-label">On this page</span>
    <nav aria-label="Table of contents">{entries.map(([id, heading]) => <a key={id} data-reading-target={id} href={`#${id}`}>{heading}</a>)}</nav>
    <div className="learn-toc-more"><a href="/blog">All articles</a><a href="/system-design">System designs</a><a href="/playground">Playground</a></div></>;
  return <aside className="learn-sidebar"><div className="learn-toc">{contents}</div>
    <details className="learn-toc-mobile"><summary>On this page</summary><div className="learn-toc">{contents}</div></details></aside>;
}
const fmt = (n: number) => new Intl.NumberFormat("en-US", { maximumFractionDigits: 6 }).format(n);
const problems: Record<string, string> = {
  "docker-for-beginners": "How can a team run the same application and its dependencies consistently across development and deployment?",
  "java-collections-guide": "How should a Java program store, look up and deduplicate groups of objects?",
  "java-streams-explained": "How can a collection be filtered and transformed into useful results with clear, testable operations?",
  "spring-boot-microservices": "How can a growing application divide responsibilities into independently deployable services?",
  "dsa-arrays-hash-maps": "How do we choose between indexed storage and fast key-based lookups?",
  "system-design-fundamentals": "How do requirements and traffic estimates influence an architecture before implementation begins?",
  "github-vercel-deployment": "How can a team turn a source-code change into a deployed website reliably?",
  "database-indexes-explained": "How can a database find matching rows efficiently as a table grows?",
  "message-queues-explained": "How can producers and consumers exchange work when their processing speeds differ?",
  "react-state": "How does a React interface stay in sync with changing application data?",
  "responsive-layouts": "How can a layout remain usable across phones, tablets and desktop screens?",
  "vite-deployment": "How can a Vite application be built and served reliably on a hosting platform?",
};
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
  return <Shell active={product ? "playground" : "system-design"} document><div className="learn-reading"><Toc entries={entries} area="system-design" title={`${design.title} System Design`} product={product} /><article>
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
    </article></div>
  </Shell>;
}
export function BlogPage({ item, slot }: { item: Post; slot?: string }) {
  const { sections, minutes } = postBody(item.slug);
  return <Shell active="blog" document><div className="learn-reading"><Toc area="blog" title={item.title} entries={[
      ["problem", "Problem and overview"],
      ...sections.map((s): [string, string] => [s.id, s.heading]),
      ["documentation", "Official documentation"],
      ["related", "More technical notes"],
    ]} />
      <article><LearningHero topic={item.slug} label={<><a href="/blog">Blog</a> / {item.category}</>} title={item.title} description={item.summary}>
        <p className="ethyne-byline">By Charan Kumar · {minutes} min read · Updated <time dateTime={UPDATED}>30 December 2026</time></p></LearningHero>
      <section id="problem"><h2>Problem and overview</h2><p>{problems[item.slug] ?? item.summary}</p></section>
      {sections.map((s, i) => <React.Fragment key={s.id}>
        <section id={s.id}><h2>{s.heading}</h2><div className="prose" dangerouslySetInnerHTML={{ __html: s.html }} /></section>
        {i === 1 && <Ad slot={slot} />}
      </React.Fragment>)}
        <section id="documentation"><h2>Official documentation</h2><p>Check the current reference before using these examples in production.</p><DocLinks links={postDocs[item.slug] ?? []} /></section>
        <section id="related"><h2>More technical notes</h2><div className="learn-grid">{[...posts.filter(p => p.category === item.category && p.path !== item.path), ...posts.filter(p => p.category !== item.category)].slice(0, 3).map(p => <PostCard key={p.path} item={p} />)}</div>
          <p><a href="/blog">All blog posts →</a> · <a href="/system-design">System designs →</a></p></section>
      </article></div>
  </Shell>;
}
