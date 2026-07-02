import { beginnerFeatures } from "@/data/roadmap";
import { SectionHeader } from "./SectionHeader";

export function BeginnerSection() {
  return (
    <section id="iniciantes" className="container-shell py-24">
      <div className="glass-card overflow-hidden rounded-[2.2rem] p-6 md:p-10">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <span className="section-kicker">Iniciantes</span>
            <h2 className="mt-6 text-4xl font-semibold tracking-[-0.05em] text-white md:text-5xl">
              Feito para quem precisa de direção, não só uma lista de projetos.
            </h2>
            <p className="mt-5 text-base leading-8 text-muted">
              O roadmap não assume que a pessoa já sabe tudo. Ele inclui caminho do zero,
              fontes oficiais, o que pesquisar, como resolver erros, checkpoints e passo a
              passo para começar sem ficar perdido.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {beginnerFeatures.map((feature, index) => (
              <div key={feature} className="rounded-2xl border border-white/10 bg-white/[0.035] p-4">
                <div className="mb-4 grid h-9 w-9 place-items-center rounded-xl bg-brand-gradient text-sm font-bold">
                  {index + 1}
                </div>
                <p className="text-sm font-medium text-white">{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
