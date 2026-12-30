import { useEffect } from "react";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import type { Design } from "./designs";
import { STUDY_FLOWS, STUDY_PLANS, type StudyPlan } from "./studyPlans";
import { studyTheme } from "./studyTheme";
import "./study.css";

const compact = (n: number) => new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 2 }).format(n);
const rate = (n: number) => new Intl.NumberFormat("en", { maximumFractionDigits: 1 }).format(n);
const bytes = (n: number) => {
  const units = ["B", "KB", "MB", "GB", "TB", "PB", "EB"];
  let i = 0;
  while (n >= 1000 && i < units.length - 1) { n /= 1000; i++; }
  return rate(n) + " " + units[i];
};

function StudySection({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="sd-section">
    <h3 className="sd-section-title">{title}</h3>
    {children}
  </section>;
}

function Estimation({ sizing }: { sizing: StudyPlan["sizing"] }) {
  const daily = sizing.users * sizing.actions;
  const average = daily / 86400;
  const metrics = [
    ["Daily operations", compact(daily)],
    ["Average operations/s", rate(average)],
    ["Peak operations/s", rate(average * sizing.peak)],
    ["Raw retained data", bytes(daily * sizing.bytes * sizing.days)],
  ];
  return <>
    <p className="sd-muted">Illustrative assumptions for a design exercise. These figures are not product telemetry.</p>
    <div className="sd-assumptions">
      {[
        ["Daily users", compact(sizing.users)],
        ["Operations per user/day", compact(sizing.actions)],
        ["Bytes per operation", bytes(sizing.bytes)],
        ["Retention", sizing.days + " days"],
        ["Peak factor", sizing.peak + "×"],
      ].map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}
    </div>
    <div className="sd-metrics">{metrics.map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}</div>
    <p className="sd-note">Daily operations = users × operations per user. Average rate = daily operations ÷ 86,400. Peak rate = average × peak factor. Storage = daily operations × bytes × retention days, before replication or compression.</p>
  </>;
}

function ClassView({ plan }: { plan: StudyPlan }) {
  return <>
    <p className="sd-muted">Conceptual UML classes for this example. The relationships describe the model used in the walkthrough.</p>
    <div className="sd-class-grid">
      {plan.entities.map(entity => <div className="sd-class" key={entity.name}>
        <div className="sd-class-title"><span>«entity»</span><strong>{entity.name}</strong></div>
        <ul>{entity.fields.map(field => <li key={field}>{field}</li>)}</ul>
      </div>)}
    </div>
    <div className="sd-relations" aria-label="Class relationships">
      {plan.relations.map(relation => <span key={relation}>{relation}</span>)}
    </div>
    <h4 className="sd-subtitle">Entity tables</h4>
    <div className="sd-table-grid">
      {plan.entities.map(entity => <table className="sd-table" key={entity.name}>
        <caption>{entity.name}</caption>
        <thead><tr><th scope="col">Field</th><th scope="col">Type</th></tr></thead>
        <tbody>{entity.fields.map(field => {
          const [name, ...type] = field.split(":");
          return <tr key={field}><td>{name}</td><td>{type.join(":").trim() || "—"}</td></tr>;
        })}</tbody>
      </table>)}
    </div>
  </>;
}

const DesignDetail = ({ design, onBack }: { design: Design; onBack: () => void }) => {
  const plan = STUDY_PLANS[design.slug];
  const flows = STUDY_FLOWS[design.slug] ?? [];
  useEffect(() => { window.scrollTo({ top: 0 }); }, [design.slug]);

  return <article className="sd-page" style={studyTheme(design.slug)}>
    <button type="button" className="sd-back" onClick={onBack}><ArrowLeft size={16} /> All designs</button>
    <header className="sd-detail-header">
      <p className="sd-eyebrow">{design.chapter === undefined ? "Product case study" : "System design study"}</p>
      <h2>{design.title}</h2>
      <p>{design.tagline}</p>
      <div className="sd-tags">{design.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
    </header>
    {plan ? <>
      <div className="sd-requirements">
        <StudySection title="Functional requirements">
          <ul className="sd-list">{plan.functional.map(item => <li key={item}>{item}</li>)}</ul>
        </StudySection>
        <StudySection title="Non-functional requirements">
          <ul className="sd-list">{plan.quality.map(item => <li key={item}>{item}</li>)}</ul>
        </StudySection>
      </div>
      <StudySection title="Back-of-the-envelope estimation"><Estimation sizing={plan.sizing} /></StudySection>
      <StudySection title="Architecture and request flow">
        <p className="sd-muted">Static, simplified paths through the proposed components.</p>
        <div className="sd-flows">{flows.map((flow, index) => <div className="sd-flow" key={index}>
          {flow.map((node, i) => <span className="sd-hop" key={node}>
            {i > 0 && <ArrowRight size={16} aria-hidden="true" />}
            <span className="sd-node">{node}</span>
          </span>)}
        </div>)}</div>
      </StudySection>
      <StudySection title="Class diagram and entities"><ClassView plan={plan} /></StudySection>
    </> : <StudySection title="Requirements">
      <ul className="sd-list">{design.requirements.map(item => <li key={item}>{item}</li>)}</ul>
      <p className="sd-note">Additional study models are not available for this entry.</p>
    </StudySection>}
    <StudySection title="Design trade-offs">
      <div className="sd-requirements">
        <div><h4 className="sd-subtitle">Benefits</h4><ul className="sd-list">{design.good.map(item => <li key={item}>{item}</li>)}</ul></div>
        <div><h4 className="sd-subtitle">Limitations</h4><ul className="sd-list">{design.bad.map(item => <li key={item}>{item}</li>)}</ul></div>
      </div>
    </StudySection>
    <p className="sd-note">Illustrative study design. Product internals may differ. Reference framework from <a href="https://github.com/liquidslr/system-design-notes" target="_blank" rel="noreferrer">system-design-notes <ExternalLink size={12} /></a>.</p>
  </article>;
};

export default DesignDetail;
