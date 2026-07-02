type SectionHeaderProps = {
  kicker: string;
  title: string;
  description: string;
};

export function SectionHeader({ kicker, title, description }: SectionHeaderProps) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <span className="section-kicker">{kicker}</span>
      <h2 className="mt-6 text-balance text-4xl font-semibold tracking-[-0.045em] text-white md:text-5xl">
        {title}
      </h2>
      <p className="mx-auto mt-5 max-w-2xl text-balance text-base leading-8 text-muted">
        {description}
      </p>
    </div>
  );
}
