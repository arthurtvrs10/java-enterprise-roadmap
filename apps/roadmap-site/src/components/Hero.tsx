import { LogoMark } from "./LogoMark";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 md:pt-40">
      <div className="absolute inset-0 -z-10 grid-bg opacity-70" />
      <div className="absolute left-1/2 top-10 -z-10 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-violet/20 blur-[120px]" />
      <div className="absolute right-0 top-32 -z-10 h-[360px] w-[360px] rounded-full bg-blue/15 blur-[110px]" />

      <div className="container-shell">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.035] px-4 py-2 text-sm text-lavender">
            <span className="h-2 w-2 rounded-full bg-magenta shadow-[0_0_18px_#FF4DDA]" />
            Roadmap prático para dominar projetos de empresa
          </div>

          <h1 className="text-balance text-5xl font-semibold leading-[1.02] tracking-[-0.06em] text-white md:text-7xl">
            Seu roadmap para dominar{" "}
            <span className="gradient-text">Full Stack</span> de verdade.
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-balance text-base leading-8 text-muted md:text-lg">
            Projetos práticos em Java, Spring Boot, Node.js e NestJS para evoluir do
            nível Júnior ao Sênior construindo sistemas semelhantes aos usados em
            empresas reais.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="/desafios"
              className="rounded-full bg-brand-gradient px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:scale-[1.02]"
            >
              Ver desafios
            </a>
            <a
              href="#trilhas"
              className="rounded-full border border-white/10 bg-white/[0.035] px-6 py-3 text-sm font-semibold text-white transition hover:border-violet/60"
            >
              Explorar trilhas
            </a>
          </div>
        </div>

        <div className="relative mx-auto mt-16 max-w-5xl">
          <div className="absolute inset-x-20 -top-8 h-24 bg-magenta/20 blur-[80px]" />
          <div className="glass-card relative overflow-hidden rounded-[2rem] p-4 md:p-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <LogoMark className="h-10 w-10" />
                <div>
                  <p className="text-sm font-semibold text-white">Full Stack Enterprise Roadmap</p>
                  <p className="text-xs text-muted">Build • Ship • Scale</p>
                </div>
              </div>
              <div className="hidden gap-2 md:flex">
                {["Java", "Node", "React", "Docker"].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1 text-xs text-muted"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid gap-4 pt-5 md:grid-cols-[1.1fr_0.9fr]">
              <div className="rounded-3xl border border-white/10 bg-black/30 p-5">
                <p className="mb-4 text-xs uppercase tracking-[0.25em] text-lavender">
                  Progressão
                </p>
                <div className="space-y-3">
                  {["Júnior", "Júnior+", "Pleno", "Sênior"].map((level, index) => (
                    <div key={level} className="flex items-center gap-4">
                      <div className="grid h-10 w-10 place-items-center rounded-2xl bg-white/[0.04] text-sm text-white">
                        {index + 1}
                      </div>
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full bg-brand-gradient"
                          style={{ width: `${35 + index * 18}%` }}
                        />
                      </div>
                      <span className="w-20 text-right text-sm text-muted">{level}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-black/30 p-5">
                <p className="mb-4 text-xs uppercase tracking-[0.25em] text-lavender">
                  Projeto final
                </p>
                <div className="rounded-2xl border border-violet/25 bg-violet/10 p-5">
                  <p className="text-2xl font-semibold text-white">Enterprise Platform</p>
                  <p className="mt-3 text-sm leading-6 text-muted">
                    Gateway, microsserviços, Kafka, Redis, autenticação, CI/CD,
                    observabilidade e documentação.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-4">
              {[
                ["2", "Trilhas"],
                ["40", "Desafios"],
                ["24", "Semanas"],
                ["100%", "Prático"]
              ].map(([value, label]) => (
                <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.035] p-4">
                  <p className="text-2xl font-semibold text-white">{value}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.18em] text-muted">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
