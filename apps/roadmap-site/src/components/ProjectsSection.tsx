import Link from "next/link";
import { projects } from "@/data/roadmap";
import { SectionHeader } from "./SectionHeader";

const projectLinks: Record<string, string> = {
  "CRM de Clientes": "/desafios/java-01-crm-clientes",
  "Autenticação JWT": "/desafios/java-02-auth-jwt",
  "Sistema de Pedidos": "/desafios/java-05-sistema-pedidos",
  "Filas e Eventos": "/desafios/java-06-filas-eventos",
  Marketplace: "/desafios/java-11-marketplace",
  "SaaS Multiempresa": "/desafios/java-16-saas",
  "Saga e Outbox": "/desafios/java-17-saga-outbox",
  "Enterprise Platform": "/desafios/java-20-enterprise-platform"
};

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
          <Link
            key={project.name}
            href={projectLinks[project.name] ?? "/desafios"}
            className="glass-card card-hover rounded-[1.7rem] p-5"
          >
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
                <span
                  key={concept}
                  className="rounded-full bg-violet/10 px-2.5 py-1 text-[11px] text-lavender"
                >
                  {concept}
                </span>
              ))}
            </div>
            <p className="mt-5 text-sm font-semibold text-white">Abrir descrição →</p>
          </Link>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Link
          href="/desafios"
          className="inline-flex rounded-full border border-white/10 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white transition hover:border-violet/60"
        >
          Ver todos os 40 desafios
        </Link>
      </div>
    </section>
  );
}
