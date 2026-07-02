import { SectionHeader } from "./SectionHeader";

const folders = [
  ["apps/roadmap-site", "Site elegante de apresentação do roadmap."],
  ["apps/web-admin", "Frontend funcional para consumir as APIs."],
  ["tracks/java-springboot", "Projetos e docs da trilha Java."],
  ["tracks/node-nestjs", "Projetos e docs da trilha Node/NestJS."],
  ["docs", "Guias globais para iniciantes e padrões técnicos."],
  ["diagrams", "Diagramas de arquitetura e fluxos."]
];

export function RepoStructure() {
  return (
    <section id="github" className="container-shell py-24">
      <SectionHeader
        kicker="GitHub"
        title="Tudo organizado em um único repositório."
        description="O site, o roadmap, as trilhas, a documentação e o frontend ficam juntos, mas separados por responsabilidade."
      />

      <div className="glass-card rounded-[2rem] p-6">
        <div className="grid gap-4 md:grid-cols-2">
          {folders.map(([folder, description]) => (
            <div key={folder} className="rounded-2xl border border-white/10 bg-black/30 p-5">
              <code className="text-sm text-lavender">{folder}</code>
              <p className="mt-3 text-sm leading-6 text-muted">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
