import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { challenges, getChallengeBySlug } from "@/data/challenges";

type ChallengePageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return challenges.map((challenge) => ({
    slug: challenge.slug
  }));
}

export function generateMetadata({ params }: ChallengePageProps) {
  const challenge = getChallengeBySlug(params.slug);

  if (!challenge) {
    return {
      title: "Desafio não encontrado"
    };
  }

  return {
    title: `${challenge.title} | ${challenge.trackLabel}`,
    description: challenge.summary
  };
}

function InfoList({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="glass-card rounded-[2rem] p-6">
      <h2 className="text-2xl font-semibold tracking-[-0.04em] text-white">{title}</h2>
      <ul className="mt-5 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-7 text-muted">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gradient" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function ChallengeDetailsPage({ params }: ChallengePageProps) {
  const challenge = getChallengeBySlug(params.slug);

  if (!challenge) {
    notFound();
  }

  return (
    <>
      <div className="noise" />
      <Navbar />

      <main className="pt-32">
        <section className="container-shell">
          <Link
            href="/desafios"
            className="mb-8 inline-flex rounded-full border border-white/10 bg-white/[0.035] px-4 py-2 text-sm text-lavender transition hover:border-violet/60"
          >
            ← Voltar para desafios
          </Link>

          <div className="glass-card overflow-hidden rounded-[2.4rem] p-6 md:p-10">
            <div className="flex flex-col justify-between gap-6 md:flex-row">
              <div>
                <div className="mb-5 flex flex-wrap gap-3">
                  <span className="rounded-full bg-brand-gradient px-4 py-1.5 text-xs font-semibold text-white">
                    {challenge.number}
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.035] px-4 py-1.5 text-xs text-lavender">
                    {challenge.level}
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.035] px-4 py-1.5 text-xs text-muted">
                    {challenge.trackLabel}
                  </span>
                </div>

                <h1 className="max-w-4xl text-balance text-5xl font-semibold leading-[1.02] tracking-[-0.06em] text-white md:text-7xl">
                  {challenge.title}
                </h1>

                <p className="mt-7 max-w-3xl text-base leading-8 text-muted md:text-lg">
                  {challenge.summary}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {challenge.stack.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1 text-xs text-white"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="container-shell grid gap-6 py-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="glass-card rounded-[2rem] p-6">
            <p className="text-xs uppercase tracking-[0.22em] text-lavender">Contexto</p>
            <h2 className="mt-4 text-2xl font-semibold tracking-[-0.04em] text-white">
              Problema de negócio
            </h2>
            <p className="mt-5 text-sm leading-8 text-muted">{challenge.context}</p>
          </div>

          <div className="glass-card rounded-[2rem] p-6">
            <p className="text-xs uppercase tracking-[0.22em] text-lavender">Objetivo</p>
            <h2 className="mt-4 text-2xl font-semibold tracking-[-0.04em] text-white">
              O que você precisa construir
            </h2>
            <p className="mt-5 text-sm leading-8 text-muted">{challenge.objective}</p>
          </div>
        </section>

        <section className="container-shell grid gap-6 pb-12 lg:grid-cols-2">
          <InfoList title="Requisitos funcionais" items={challenge.requirements} />
          <InfoList title="Regras de negócio" items={challenge.businessRules} />
          <InfoList title="Casos de borda" items={challenge.edgeCases} />
          <InfoList title="Critérios de aceite" items={challenge.acceptanceCriteria} />
        </section>

        <section className="container-shell grid gap-6 pb-12 lg:grid-cols-[1fr_0.9fr]">
          <InfoList title="Como fazer passo a passo" items={challenge.steps} />

          <div className="space-y-6">
            <InfoList title="O que você vai aprender" items={challenge.learning} />

            <section className="glass-card rounded-[2rem] p-6">
              <h2 className="text-2xl font-semibold tracking-[-0.04em] text-white">
                O que pesquisar
              </h2>
              <div className="mt-5 space-y-3">
                {challenge.searchTerms.map((term) => (
                  <code
                    key={term}
                    className="block rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-lavender"
                  >
                    {term}
                  </code>
                ))}
              </div>
            </section>
          </div>
        </section>

        <section className="container-shell pb-24">
          <div className="rounded-[2.3rem] border border-white/10 bg-black p-8 text-center shadow-glow md:p-12">
            <p className="text-xs uppercase tracking-[0.24em] text-lavender">
              Próxima ação
            </p>
            <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-semibold tracking-[-0.05em] text-white">
              Abra a pasta do projeto no repositório e siga a task list.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-muted">
              Procure por este desafio dentro de <code>tracks/</code>, leia os arquivos
              de documentação e implemente em pequenas tarefas.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                href="/desafios"
                className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-black"
              >
                Ver todos os desafios
              </Link>
              <Link
                href="/"
                className="rounded-full border border-white/10 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white"
              >
                Voltar para home
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
