import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowUpRight, Search } from "lucide-react";
import { DESIGNS, type Design } from "./designs";
import { REAL_WORLD } from "./realWorld";
import DesignDetail, { BrandMark } from "./DesignDetail";
import { DEEP_STUDIES } from "./deepStudies";
import { studyTheme } from "./studyTheme";
import "./deep.css";

const ALL = [...REAL_WORLD, ...DESIGNS];
const matches = (d: Design, q: string) => !q || `${d.title} ${d.tagline} ${d.tags.join(" ")}`.toLowerCase().includes(q);

function Card({ design, onOpen }: { design: Design; onOpen: () => void }) {
  const study = DEEP_STUDIES[design.slug];
  return <button type="button" onClick={onOpen} className="study-card" style={studyTheme(design.slug)}>
    <span className="study-card-top"><BrandMark slug={design.slug} title={design.title} /><ArrowUpRight size={19} /></span>
    <strong>{design.title}</strong>
    <span className="study-card-description">{design.tagline}</span>
    <span className="study-card-bottom">{study ? `${study.models.length} domain classes` : "Overview"}<span>Read study →</span></span>
  </button>;
}

export default function SystemDesignSection() {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState("");
  const open = ALL.find(d => d.slug === params.get("design"));
  const q = query.trim().toLowerCase();
  const products = useMemo(() => REAL_WORLD.filter(d => matches(d, q)), [q]);
  const concepts = useMemo(() => DESIGNS.filter(d => matches(d, q)), [q]);
  const show = (d: Design) => setParams({ design: d.slug });
  if (open) return <DesignDetail key={open.slug} design={open} onBack={() => { setParams({}); window.scrollTo({ top: 0 }); }} />;
  return <div className="study-library">
    <a href="/system-design" className="study-back">Browse standalone system-design articles →</a>
    <a href="/blog" className="study-back">Technical blog →</a>
    <div className="study-library-tools">
      <div><p className="study-kicker">Study library</p><h2>Explore system designs</h2></div>
      <label className="study-search"><Search size={18} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search case studies" aria-label="Search case studies" /></label>
    </div>
    {products.length > 0 && <section><h3>Product case studies</h3>
      <div className="study-cards">{products.map(d => <Card key={d.slug} design={d} onOpen={() => show(d)} />)}</div>
    </section>}
    {concepts.length > 0 && <section><h3>Core concepts</h3>
      <div className="study-cards">{concepts.map(d => <Card key={d.slug} design={d} onOpen={() => show(d)} />)}</div>
    </section>}
    {!products.length && !concepts.length && <p>No case studies match your search.</p>}
  </div>;
}
