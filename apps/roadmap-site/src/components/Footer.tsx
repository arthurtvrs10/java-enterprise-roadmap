import { LogoMark } from "./LogoMark";

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="container-shell flex flex-col justify-between gap-6 md:flex-row md:items-center">
        <div className="flex items-center gap-3">
          <LogoMark className="h-10 w-10" />
          <div>
            <p className="text-sm font-semibold text-white">Tavares Devv</p>
            <p className="text-xs text-muted">Full Stack Enterprise Roadmap</p>
          </div>
        </div>
        <p className="text-sm uppercase tracking-[0.24em] text-muted">
          Build • Ship • Scale
        </p>
      </div>
    </footer>
  );
}
