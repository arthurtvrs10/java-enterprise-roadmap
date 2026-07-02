import { LogoMark } from "./LogoMark";

const links = [
  { href: "/#trilhas", label: "Trilhas" },
  { href: "/#niveis", label: "Níveis" },
  { href: "/desafios", label: "Desafios" },
  { href: "/#iniciantes", label: "Iniciantes" }
];

export function Navbar() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-background/70 backdrop-blur-xl">
      <nav className="container-shell flex h-20 items-center justify-between">
        <a href="/" className="flex items-center gap-3">
          <LogoMark />
          <div>
            <p className="text-sm font-semibold tracking-wide text-white">Tavares Devv</p>
            <p className="text-[10px] uppercase tracking-[0.25em] text-muted">
              Enterprise Roadmap
            </p>
          </div>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted transition hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="/desafios"
          className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-black transition hover:bg-lavender"
        >
          Ver desafios
        </a>
      </nav>
    </header>
  );
}
