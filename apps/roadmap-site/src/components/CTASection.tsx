export function CTASection() {
  return (
    <section className="container-shell py-24">
      <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-black p-8 text-center shadow-glow md:p-14">
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-violet/25 to-transparent" />
        <div className="absolute bottom-0 left-1/2 h-48 w-[720px] -translate-x-1/2 bg-magenta/20 blur-[120px]" />

        <div className="relative">
          <span className="section-kicker">Comece agora</span>
          <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-semibold tracking-[-0.05em] text-white md:text-6xl">
            Construa projetos que contam uma história real de evolução.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-muted">
            Comece pelo Projeto 01, documente cada aprendizado e transforme seu GitHub
            em um portfólio técnico de engenharia Full Stack.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <a href="#" className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-black">
              Voltar ao topo
            </a>
            <a
              href="#projetos"
              className="rounded-full border border-white/10 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white"
            >
              Ver projetos
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
