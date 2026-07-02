import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LogoMark } from "@/components/LogoMark";
import { getChallengesByTrack } from "@/data/challenges";

export const metadata = {
  title: "Desafios | Tavares Devv Roadmap",
  description:
    "Lista completa dos desafios do Full Stack Enterprise Roadmap com trilhas Java + Spring Boot e Node.js + NestJS."
};

const tracks = [
  {
    id: "java-springboot" as const,
    title: "Java + Spring Boot",
    description:
      "Projetos focados em stack corporativa, APIs REST, JPA, Spring Security, Kafka, Redis e microsserviços."
  },
  {
    id: "node-nestjs" as const,
    title: "Node.js + NestJS",
    description:
      "Projetos focados em TypeScript, NestJS, Prisma, Redis, BullMQ, WebSocket, Kafka e arquitetura modular."
  }
];

export default function ChallengesPage() {
  return (
    <>
      <div className="noise" />
      <Navbar />

      <main className="pt-32">
        <section className="container-shell">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.035] px-4 py-2 text-sm text-lavender">
              <span className="h-2 w-2 rounded-full bg-magenta shadow-[0_0_18px_#FF4DDA]" />
              Desafios práticos
            </div>

            <h1 className="text-balance text-5xl font-semibold leading-[1.02] tracking-[-0.06em] text-white md:text-7xl">
              Escolha um desafio e veja o{" "}
              <span className="gradient-text">passo a passo</span>.
            </h1>

            <p className="mx-auto mt-7 max-w-2xl text-balance text-base leading-8 text-muted md:text-lg">
              Cada desafio possui contexto, objetivo, requisitos, regras de negócio,
              casos de borda, critérios de aceite, fontes de pesquisa e roteiro de execução.
            </p>
          </div>
        </section>

        <section className="container-shell py-20">
          <div className="grid gap-10">
            {tracks.map((track) => {
              const challenges = getChallengesByTrack(track.id);

              return (
                <div key={track.id} className="glass-card rounded-[2rem] p-6 md:p-8">
                  <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
                    <div>
                      <div className="mb-4 flex items-center gap-3">
                        <LogoMark className="h-10 w-10" />
                        <span className="text-xs uppercase tracking-[0.24em] text-lavender">
                          Trilha
                        </span>
                      </div>
                      <h2 className="text-3xl font-semibold tracking-[-0.04em] text-white">
                        {track.title}
                      </h2>
                      <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
                        {track.description}
                      </p>
                    </div>

                    <p className="rounded-full border border-white/10 bg-white/[0.035] px-4 py-2 text-sm text-muted">
                      {challenges.length} desafios
                    </p>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {challenges.map((challenge) => (
                      <Link
                        key={challenge.slug}
                        href={`/desafios/${challenge.slug}`}
                        className="card-hover rounded-3xl border border-white/10 bg-black/30 p-5"
                      >
                        <div className="mb-5 flex items-center justify-between">
                          <span className="text-sm font-semibold text-lavender">
                            {challenge.number}
                          </span>
                          <span className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1 text-[11px] text-muted">
                            {challenge.level}
                          </span>
                        </div>

                        <h3 className="text-xl font-semibold tracking-[-0.03em] text-white">
                          {challenge.title}
                        </h3>

                        <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted">
                          {challenge.summary}
                        </p>

                        <div className="mt-5 flex flex-wrap gap-2">
                          {challenge.learning.slice(0, 3).map((item) => (
                            <span
                              key={item}
                              className="rounded-full bg-violet/10 px-2.5 py-1 text-[11px] text-lavender"
                            >
                              {item}
                            </span>
                          ))}
                        </div>

                        <p className="mt-5 text-sm font-semibold text-white">
                          Ver desafio completo →
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
