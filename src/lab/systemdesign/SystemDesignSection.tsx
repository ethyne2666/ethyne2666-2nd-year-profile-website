import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowUpRight, Search } from "lucide-react";
import { DESIGNS, type Design } from "./designs";
import { REAL_WORLD } from "./realWorld";
import DesignDetail from "./DesignDetail";
import { studyTheme } from "./studyTheme";
import "./study.css";

const ALL = [...REAL_WORLD, ...DESIGNS];
const matches = (design: Design, query: string) =>
  !query || `${design.title} ${design.tagline} ${design.tags.join(" ")}`.toLowerCase().includes(query);

function Card({ design, onOpen }: { design: Design; onOpen: () => void }) {
  return <button type="button" onClick={onOpen} className="sd-card" style={studyTheme(design.slug)}>
    <span className="sd-card-top"><span className="sd-eyebrow">{design.chapter === undefined ? "Product study" : "Core concept"}</span><ArrowUpRight size={19} /></span>
    <span className="sd-card-title">{design.title}</span>
    <span className="sd-card-description">{design.tagline}</span>
    <span className="sd-tags">{design.tags.map(tag => <span key={tag}>{tag}</span>)}</span>
  </button>;
}

function Heading({ title, text }: { title: string; text: string }) {
  return <header className="sd-list-heading"><h2>{title}</h2><p>{text}</p></header>;
}

export default function SystemDesignSection() {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState("");
  const open = ALL.find(design => design.slug === params.get("design"));
  const q = query.trim().toLowerCase();
  const products = useMemo(() => REAL_WORLD.filter(design => matches(design, q)), [q]);
  const concepts = useMemo(() => DESIGNS.filter(design => matches(design, q)), [q]);

  if (open) return <DesignDetail key={open.slug} design={open} onBack={() => setParams({})} />;

  return <div className="sd-browser">
    <label className="sd-search"><Search size={18} aria-hidden="true" /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search system designs" aria-label="Search system designs" /></label>
    {products.length > 0 && <section>
      <Heading title="Product case studies" text="Explore example architectures for familiar products." />
      <div className="sd-card-grid">{products.map(design => <Card key={design.slug} design={design} onOpen={() => setParams({ design: design.slug })} />)}</div>
    </section>}
    {concepts.length > 0 && <section>
      <Heading title="Core concepts" text="Explore reusable system-design building blocks." />
      <div className="sd-card-grid">{concepts.map(design => <Card key={design.slug} design={design} onOpen={() => setParams({ design: design.slug })} />)}</div>
    </section>}
    {products.length + concepts.length === 0 && <p className="sd-muted">No designs match your search.</p>}
  </div>;
}
