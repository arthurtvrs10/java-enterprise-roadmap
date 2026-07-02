import { learning } from "@/data/roadmap";
import { SectionHeader } from "./SectionHeader";

export function LearningGrid() {
  return (
    <section className="container-shell py-24">
      <SectionHeader
        kicker="Aprendizado"
        title="Tudo conectado aos requisitos de vagas Full Stack."
        description="O foco é aprender tecnologias por necessidade, aplicando em projetos com contexto, regras e entrega."
      />

      <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {learning.map((item) => (
          <div key={item} className="glass-card card-hover rounded-2xl p-5">
            <div className="mb-4 h-1.5 w-16 rounded-full bg-brand-gradient" />
            <p className="font-medium text-white">{item}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
