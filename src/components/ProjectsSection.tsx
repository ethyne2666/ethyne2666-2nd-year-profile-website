import { ArrowUpRight, ChevronDown, Github } from "lucide-react";
import { projects } from "@/lib/projects";
import { projectDesigns } from "@/lib/projectDesigns";
import ProjectDesignDetails from "./ProjectDesignDetails";

export default function ProjectsSection() {
  return <section id="projects" className="bg-white px-5 py-20 text-neutral-950 sm:px-8 sm:py-24">
    <div className="mx-auto max-w-5xl">
      <header className="mb-10 text-center sm:mb-12">
        <p className="font-mono text-xs uppercase tracking-[.24em] text-neutral-500">Selected work</p>
        <h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-6xl">Projects</h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-neutral-600 sm:text-base">Explore each project for its details, technologies and system design.</p>
        <div className="mx-auto mt-6 h-px w-16 bg-neutral-950" />
      </header>
      <div className="space-y-3">
        {projects.map(project => {
          const design = projectDesigns[project.id];
          return <details key={project.id} className="group overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm open:border-neutral-400">
            <summary className="flex cursor-pointer list-none items-center gap-3 p-3 transition hover:bg-neutral-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] sm:gap-5 sm:p-5 [&::-webkit-details-marker]:hidden">
              <img src={project.image} alt="" loading="lazy" className="h-16 w-20 flex-none rounded-xl bg-neutral-100 object-cover sm:h-20 sm:w-36" />
              <div className="min-w-0 flex-1">
                <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 sm:text-xs">{project.category}</p>
                <h3 className="mt-1 text-base font-bold tracking-tight sm:text-xl">{project.title}</h3>
                <p className="mt-1 hidden text-sm leading-5 text-neutral-600 sm:block">{project.description}</p>
              </div>
              <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full border border-neutral-200 text-neutral-600 transition group-open:rotate-180 group-open:bg-neutral-950 group-open:text-white">
                <ChevronDown className="h-4 w-4" />
              </span>
            </summary>
            <div className="border-t border-neutral-200 px-4 py-6 sm:px-7 sm:py-8">
              <p className="text-sm leading-7 text-neutral-700">{project.details}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map(tag => <span key={tag} className="rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 text-xs text-neutral-600">{tag}</span>)}
              </div>
              {design && <div className="mt-8 border-t border-neutral-200 pt-7"><ProjectDesignDetails design={design} /></div>}
              {(project.codeLink || project.demoLink) && <div className="mt-6 flex flex-wrap gap-3 border-t border-neutral-200 pt-5">
                {project.demoLink && <a href={project.demoLink} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-neutral-950 px-4 py-2 text-sm font-medium text-white">Live demo <ArrowUpRight className="h-4 w-4" /></a>}
                {project.codeLink && <a href={project.codeLink} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-neutral-300 px-4 py-2 text-sm font-medium"><Github className="h-4 w-4" /> Source code <ArrowUpRight className="h-4 w-4" /></a>}
              </div>}
            </div>
          </details>;
        })}
      </div>
      <div className="mt-10 text-center">
        <a href="https://github.com/ethyne2666" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-neutral-300 px-5 py-3 text-sm font-medium"><Github className="h-4 w-4" /> More projects on GitHub <ArrowUpRight className="h-4 w-4" /></a>
      </div>
    </div>
  </section>;
}
