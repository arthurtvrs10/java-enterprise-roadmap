import { tracks } from "@/data/roadmap";
import { SectionHeader } from "./SectionHeader";

export function TracksSection() {
  return (
    <section id="trilhas" className="container-shell py-24">
      <SectionHeader
        kicker="Duas trilhas"
        title="Escolha uma stack principal. Evolua com profundidade."
        description="O repositório mantém Java e Node/NestJS no mesmo lugar, mas separados por trilhas para evitar confusão e facilitar comparação."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {tracks.map((track) => (
          <article key={track.name} className="glass-card card-hover rounded-[2rem] p-7">
            <div className="mb-6 inline-flex rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs uppercase tracking-[0.2em] text-lavender">
              {track.tag}
            </div>
            <h3 className="text-3xl font-semibold tracking-[-0.04em] text-white">
              {track.name}
            </h3>
            <p className="mt-4 min-h-24 text-sm leading-7 text-muted">{track.description}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {track.stack.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1 text-xs text-white"
                >
                  {item}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
