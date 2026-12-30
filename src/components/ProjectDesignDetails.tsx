import type { ProjectDesign } from "@/lib/projectDesigns";
import ProjectDiagram from "./ProjectDiagram";

export default function ProjectDesignDetails({ design }: { design: ProjectDesign }) {
  return <div className="space-y-8">
    <section>
      <h4 className="text-xl font-bold tracking-tight">System design</h4>
      <p className="mt-2 max-w-3xl text-sm leading-7 text-neutral-600">{design.summary}</p>
      <div className="mt-4"><ProjectDiagram title="Service architecture diagram" {...design.architecture} /></div>
      <p className="mt-2 text-xs text-neutral-500">Service architecture · scroll horizontally on smaller screens.</p>
    </section>
    <section className="grid gap-6 lg:grid-cols-2">
      <div>
        <h4 className="text-lg font-bold">Functional requirements</h4>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-neutral-700">
          {design.requirements.map(requirement => <li key={requirement}>{requirement}</li>)}
        </ul>
      </div>
      <div>
        <h4 className="text-lg font-bold">Service flow</h4>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-6 text-neutral-700">
          {design.flow.map(step => <li key={step}>{step}</li>)}
        </ol>
      </div>
    </section>
    <section>
      <h4 className="text-xl font-bold tracking-tight">Domain class diagram</h4>
      <p className="mt-2 text-sm leading-6 text-neutral-600">Fields from the project’s domain models, with logical ID references shown as dashed arrows.</p>
      <div className="mt-4"><ProjectDiagram title="Domain class diagram" {...design.classes} classDiagram /></div>
      <p className="mt-2 text-xs leading-5 text-neutral-500">{design.classes.note}</p>
    </section>
    {design.endpoints && <section>
      <h4 className="text-lg font-bold">Documented API routes</h4>
      <div className="mt-3 flex flex-wrap gap-2">{design.endpoints.map(endpoint => <code key={endpoint} className="rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-2 text-xs text-neutral-700">{endpoint}</code>)}</div>
    </section>}
    <a href={design.source} target="_blank" rel="noreferrer" className="text-sm font-medium underline underline-offset-4">Explore source and documentation ↗</a>
  </div>;
}
