import type { ReactNode } from "react";

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
};

export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: PageHeroProps) {
  return (
    <section className="mesh-bg relative overflow-hidden pt-28 pb-16 text-white md:pt-36 md:pb-20">
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <div className="absolute -left-20 top-10 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-sky-500/10 blur-3xl" />
      </div>
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        {eyebrow ? (
          <p className="fade-up text-xs font-semibold uppercase tracking-[0.28em] text-accent-soft">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="fade-up fade-up-delay-1 font-display mt-4 max-w-4xl text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
          {title}
        </h1>
        {description ? (
          <p className="fade-up fade-up-delay-2 mt-5 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">
            {description}
          </p>
        ) : null}
        {children ? (
          <div className="fade-up fade-up-delay-3 mt-8">{children}</div>
        ) : null}
      </div>
      <div className="pulse-line absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-accent/70 to-transparent" />
    </section>
  );
}
