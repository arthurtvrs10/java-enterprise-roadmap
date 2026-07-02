import Image from "next/image";
import { LogoMark } from "./LogoMark";
import { SectionHeader } from "./SectionHeader";

const colors = [
  ["Deep Black", "#050509"],
  ["Electric Violet", "#7B5CFF"],
  ["Neon Blue", "#3AA5FF"],
  ["Soft Lavender", "#C4B5FF"],
  ["Magenta Glow", "#FF4DDA"]
];

export function BrandIdentity() {
  return (
    <section className="container-shell py-24">
      <SectionHeader
        kicker="Identidade"
        title="Uma marca visual para um roadmap técnico e elegante."
        description="A identidade Tavares Devv combina estética SaaS premium com elementos de código, arquitetura, progresso e desenvolvimento real."
      />

      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="glass-card rounded-[2rem] p-6">
          <p className="text-xs uppercase tracking-[0.22em] text-lavender">Brand Mark</p>
          <div className="mt-8 flex items-center gap-5">
            <LogoMark className="h-24 w-24" />
            <div>
              <h3 className="text-4xl font-semibold tracking-[-0.05em] text-white">
                Tavares Devv
              </h3>
              <p className="mt-2 text-sm uppercase tracking-[0.28em] text-lavender">
                Full Stack Enterprise Roadmap
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-5 gap-3">
            {colors.map(([name, color]) => (
              <div key={name}>
                <div
                  className="h-16 rounded-2xl border border-white/10"
                  style={{ background: color }}
                />
                <p className="mt-2 text-[11px] text-muted">{name}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card rounded-[2rem] p-4">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem] border border-white/10 bg-black/40">
            <Image
              src="/brand/identity.png"
              alt="Identidade visual Tavares Devv"
              fill
              className="object-cover"
              priority={false}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
