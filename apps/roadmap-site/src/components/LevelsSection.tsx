import { levels } from "@/data/roadmap";
import { SectionHeader } from "./SectionHeader";

export function LevelsSection() {
  return (
    <section id="niveis" className="container-shell py-24">
      <SectionHeader
        kicker="Níveis"
        title="Do primeiro CRUD até arquitetura distribuída."
        description="Cada nível adiciona novos problemas de engenharia, sem pular fundamentos."
      />

      <div className="relative grid gap-4 md:grid-cols-4">
        <div className="absolute left-0 right-0 top-9 hidden h-px bg-gradient-to-r from-transparent via-violet/60 to-transparent md:block" />
        {levels.map((item, index) => (
          <article key={item.level} className="relative glass-card card-hover rounded-[2rem] p-6">
            <div className="mb-6 grid h-12 w-12 place-items-center rounded-2xl bg-brand-gradient text-sm font-bold text-white">
              {index + 1}
            </div>
            <h3 className="text-2xl font-semibold text-white">{item.level}</h3>
            <p className="mt-2 text-sm text-lavender">{item.focus}</p>
            <p className="mt-4 text-sm leading-7 text-muted">{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
