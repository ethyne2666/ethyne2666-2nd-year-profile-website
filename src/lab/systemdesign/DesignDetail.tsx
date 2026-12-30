import { useEffect } from "react";
import { ArrowLeft, ArrowRight, BookOpen, ExternalLink } from "lucide-react";
import type { Design } from "./designs";
import { DEEP_STUDIES, type DeepStudy } from "./deepStudies";
import { STUDY_PLANS } from "./studyPlans";
import { STUDY_INTERFACES } from "./studyInterfaces";
import { studyTheme } from "./studyTheme";
import "./deep.css";

const sections = [
  ["requirements", "Requirements"], ["capacity", "Capacity planning"],
  ["architecture", "Architecture"], ["classes", "Class diagram"],
  ["entities", "Entity catalog"], ["interfaces", "Interfaces"], ["patterns", "Design patterns"],
];
const number = (value: number) => new Intl.NumberFormat("en-US", { maximumFractionDigits: Math.abs(value) < 1 ? 6 : 2 }).format(value);
export const hasLogo = (slug: string) => ["youtube", "zerodha", "flipkart", "whatsapp", "uber", "zomato", "netflix", "instagram"].includes(slug);

export function BrandMark({ slug, title }: { slug: string; title: string }) {
  return hasLogo(slug)
    ? <span className="study-brand"><img src={`/brand-logos/${slug}.svg`} alt="" /></span>
    : <span className="study-brand study-brand-concept"><BookOpen size={23} aria-hidden="true" /></span>;
}

function ClassGraph({ study, slug }: { study: DeepStudy; slug: string }) {
  // Layer the association graph by dependency depth. The catalog below contains
  // the full fields and the association list remains readable on narrow screens.
  const depth = new Map(study.models.map(m => [m.name, 0]));
  for (let pass = 0; pass < study.models.length; pass++) {
    let changed = false;
    for (const [from, , to] of study.relations) {
      const next = (depth.get(from) ?? 0) + 1;
      if (depth.has(to) && next > (depth.get(to) ?? 0) && next < study.models.length) {
        depth.set(to, next); changed = true;
      }
    }
    if (!changed) break;
  }
  const layers = new Map<number, string[]>();
  study.models.forEach(m => {
    const d = depth.get(m.name) ?? 0;
    layers.set(d, [...(layers.get(d) ?? []), m.name]);
  });
  const rows = [...layers.entries()].sort(([a], [b]) => a - b).flatMap(([, names]) =>
    Array.from({ length: Math.ceil(names.length / 3) }, (_, i) => names.slice(i * 3, i * 3 + 3)));
  const positions = new Map<string, { x: number; y: number; height: number }>();
  const byName = new Map(study.models.map(m => [m.name, m]));
  let bottom = 40;
  rows.forEach(row => {
    let rowHeight = 0;
    row.forEach((name, col) => {
      const height = 52 + (byName.get(name)?.fields.length ?? 0) * 19;
      rowHeight = Math.max(rowHeight, height);
      positions.set(name, { x: (900 - row.length * 272 - (row.length - 1) * 22) / 2 + col * 294, y: bottom, height });
    });
    bottom += rowHeight + 52;
  });
  return <>
    <div className="study-graph">
      <svg viewBox={`0 0 900 ${bottom}`} role="img" aria-label="UML class diagram with attributes. Full associations are listed below.">
        {hasLogo(slug) && <image href={`/brand-logos/${slug}.svg`} x="20" y="8" width="38" height="28" preserveAspectRatio="xMidYMid meet" />}
        {study.relations.map(([from, card, to], i) => {
          const a = positions.get(from), b = positions.get(to);
          if (!a || !b) return null;
          const x1 = a.x + 136, y1 = a.y + a.height, x2 = b.x + 136, y2 = b.y;
          const mid = (y1 + y2) / 2;
          return <path key={i} d={`M ${x1} ${y1} C ${x1} ${mid}, ${x2} ${mid}, ${x2} ${y2}`} fill="none" stroke="var(--study-line)" strokeWidth="1.7"><title>{from} {card} {to}</title></path>;
        })}
        {[...positions].map(([name, { x, y, height }]) => <g key={name}>
          <rect x={x} y={y} width="272" height={height} rx="8" fill="white" stroke="var(--study-ink)" strokeWidth="1.5" />
          <text x={x + 136} y={y + 16} textAnchor="middle" fontSize="11" fill="#52606d">«entity»</text>
          <text x={x + 136} y={y + 37} textAnchor="middle" fontSize="17" fontWeight="600" fill="var(--study-ink)">{name}</text>
          <path d={`M ${x} ${y + 45} H ${x + 272}`} stroke="var(--study-ink)" />
          {byName.get(name)?.fields.map((field, i) => <text key={field} x={x + 10} y={y + 63 + i * 19} fontSize="12" fontFamily="monospace" fill="#34483e">{field}</text>)}
        </g>)}
      </svg>
    </div>
    <h4>Associations and multiplicity</h4>
    <div className="study-associations">{study.relations.map(([from, card, to]) =>
      <div key={from + card + to}><strong>{from}</strong><span>{card}</span><strong>{to}</strong></div>)}</div>
  </>;
}

function Block({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return <section id={id} className="study-block"><h3>{title}</h3>{children}</section>;
}

export default function DesignDetail({ design, onBack }: { design: Design; onBack: () => void }) {
  const study = DEEP_STUDIES[design.slug];
  const requirements = STUDY_PLANS[design.slug];
  const interfaces = study?.interfaces ?? (STUDY_INTERFACES[design.slug] ?? []).map(([operation, behavior]) => ({ operation, behavior }));
  useEffect(() => { window.scrollTo({ top: 0 }); }, [design.slug]);
  return <article className="study-detail" style={studyTheme(design.slug)}>
    <button className="study-back" type="button" onClick={onBack}><ArrowLeft size={16} /> All case studies</button>
    <header className="study-cover">
      <BrandMark slug={design.slug} title={design.title} />
      <div><p className="study-kicker">Architecture case study</p><h2>{design.title}</h2><p>{design.tagline}</p></div>
    </header>
    {study && <p className="study-back"><a href={`/system-design/${design.slug === "zerodha" ? "zerodha-kite" : design.slug}`}>Open standalone article →</a></p>}
    {study ? <div className="study-document">
      <aside className="study-toc"><span>In this study</span><nav aria-label="Case study sections">
        {sections.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
      </nav></aside>
      <div className="study-content">
        <Block id="requirements" title="Requirements">
          <div className="study-two"><div><h4>Functional</h4><ul>{(study.requirements?.functional ?? requirements?.functional ?? design.requirements).map(r => <li key={r}>{r}</li>)}</ul></div>
          <div><h4>Non-functional</h4><ul>{(study.requirements?.quality ?? requirements?.quality ?? design.good).map(r => <li key={r}>{r}</li>)}</ul></div></div>
        </Block>
        <Block id="capacity" title="Back-of-the-envelope calculations">
          {design.slug === "youtube" && <div className="study-scale-reference">
            <h4>Public scale reference · YouTube, February 2024</h4>
            <p>YouTube reported over 70 billion daily Shorts views and over 1 billion hours of TV viewing per day. These are separate reported measures. The calculations below use a smaller hypothetical workload.</p>
            <div className="study-calcs">
              <div><div><strong>Shorts views per second</strong><code>70,000,000,000 ÷ 86,400</code></div><b>810,185 <small>views/s</small></b></div>
              <div><div><strong>Illustrative Shorts delivery</strong><code>70 billion × 30 s × 2 Mb/s ÷ 8</code></div><b>525 <small>PB/day</small></b></div>
              <div><div><strong>TV watch-hour equivalent</strong><code>1,000,000,000 hours ÷ 24 hours</code></div><b>41.7 million <small>average concurrent viewers</small></b></div>
            </div>
            <p className="study-caption">Delivery assumes 30 seconds at 2 Mb/s and is not reported bandwidth. Figures use the published lower bounds. <a href="https://blog.youtube/inside-youtube/2024-letter-from-neal/" target="_blank" rel="noreferrer">Read the 2024 YouTube report <ExternalLink size={12} /></a></p>
          </div>}
          <p className="study-callout">{study.assumptions}</p>
          <div className="study-calcs">{study.calculations.map(c => <div key={c.label}>
            <div><strong>{c.label}</strong><code>{c.formula}</code></div>
            <b>{number(c.value)} <small>{c.unit}</small></b>
          </div>)}</div>
          <p className="study-caption">Decimal units are used. Results exclude protocol overhead unless specified. Validate assumptions with workload measurements before provisioning.</p>
        </Block>
        <Block id="architecture" title="Architecture and workflows">
          {design.slug === "youtube" && <p className="study-callout"><strong>Rendition</strong> means one encoded version of a video, such as 720p at 2.5 Mb/s. A manifest lists available versions and their segments so a player can adapt to network conditions.</p>}
          {study.workflows.map(w => <div className="study-workflow" key={w.name}><h4>{w.name}</h4>
            <div className="study-path">{w.steps.map((s, i) => <span key={s}>{i > 0 && <ArrowRight size={14} />}<b>{s}</b></span>)}</div><p>{w.detail}</p>
          </div>)}
        </Block>
        <Block id="classes" title="UML class associations">
          <p>Conceptual domain classes and their multiplicities. The entity catalog contains the attributes for each class.</p>
          <ClassGraph study={study} slug={design.slug} />
        </Block>
        <Block id="entities" title="Entity catalog">
          <div className="study-entities">{study.models.map(m => <table key={m.name}>
            <caption>«entity» {m.name}</caption>
            <thead><tr><th scope="col">Attribute</th><th scope="col">Type</th></tr></thead>
            <tbody>{m.fields.map(field => { const [name, ...type] = field.split(":"); return <tr key={field}><td>{name}</td><td>{type.join(":").trim()}</td></tr>; })}</tbody>
          </table>)}</div>
        </Block>
        <Block id="interfaces" title="Proposed interfaces">
          <p>Example operations for this study. Actual product APIs may differ.</p>
          {interfaces.map(i => <div className="study-pattern" key={i.operation}><h4><code>{i.operation}</code></h4><p>{i.behavior}</p></div>)}
        </Block>
        <Block id="patterns" title="Design patterns and trade-offs">
          {study.patterns.map(p => <div className="study-pattern" key={p.name}><h4>{p.name}</h4><p>{p.use}</p><p className="study-caption">Trade-off · {p.tradeoff}</p></div>)}
        </Block>
        <p className="study-caption">These are illustrative designs and estimates, not verified internal product schemas. References include <a href="https://github.com/liquidslr/system-design-notes" target="_blank" rel="noreferrer">system-design-notes <ExternalLink size={12} /></a>{design.slug === "youtube" && <> and <a href="https://cloud.google.com/architecture/architecture-for-video-on-demand" target="_blank" rel="noreferrer">Google Cloud video architecture</a></>}.</p>
      </div>
    </div> : <Block id="requirements" title="Requirements"><ul>{design.requirements.map(r => <li key={r}>{r}</li>)}</ul><p>Detailed domain study unavailable for this entry.</p></Block>}
  </article>;
}
