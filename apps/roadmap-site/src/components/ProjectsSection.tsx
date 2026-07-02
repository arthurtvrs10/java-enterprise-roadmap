import { projects } from "@/data/roadmap";
import { SectionHeader } from "./SectionHeader";

export function ProjectsSection() {
  return (
    <section id="projetos" className="container-shell py-24">
      <SectionHeader
        kicker="Projetos"
        title="Desafios que parecem demandas reais de empresa."
        description="Cada projeto tem README, enunciado, task list, fontes de estudo, critérios de avaliação, checklist e documentação para iniciantes."
      />

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {projects.map((project) => (
          <article key={project.name} className="glass-card card-hover rounded-[1.7rem] p-5">
            <div className="mb-5 flex items-center justify-between">
              <span className="text-sm font-semibold text-lavender">{project.number}</span>
              <span className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1 text-[11px] text-muted">
                {project.level}
              </span>
            </div>
            <h3 className="text-xl font-semibold tracking-[-0.03em] text-white">
              {project.name}
            </h3>
            <p className="mt-3 min-h-24 text-sm leading-6 text-muted">{project.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.concepts.map((concept) => (
                <span key={concept} className="rounded-full bg-violet/10 px-2.5 py-1 text-[11px] text-lavender">
                  {concept}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
