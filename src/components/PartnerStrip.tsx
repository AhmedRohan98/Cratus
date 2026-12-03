"use client";

import Link from "next/link";

type PartnerStripProps = {
  partners: readonly string[];
  ctaHref?: string;
  ctaLabel?: string;
  showCta?: boolean;
  variant?: "band" | "panel";
};

export function PartnerStrip({
  partners,
  ctaHref = "/projects",
  ctaLabel = "View Our Projects",
  showCta = true,
  variant = "band",
}: PartnerStripProps) {
  if (variant === "panel") {
    return (
      <div className="overflow-hidden border border-line bg-line">
        <div className="grid gap-px sm:grid-cols-2 lg:grid-cols-3">
          {partners.map((partner) => (
            <div
              key={partner}
              className="flex min-h-[88px] items-center justify-center bg-surface-elevated px-6 py-7 text-center"
            >
              <span className="font-display text-base font-semibold tracking-[0.14em] text-steel/70 md:text-lg">
                {partner}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const loop = [...partners, ...partners];

  return (
    <div className="relative">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-steel-deep to-transparent md:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-steel-deep to-transparent md:w-28" />

      <div className="overflow-hidden py-2">
        <div className="partner-marquee flex w-max items-center gap-10 md:gap-14">
          {loop.map((partner, index) => (
            <span
              key={`${partner}-${index}`}
              className="flex items-center gap-10 md:gap-14"
            >
              <span className="font-display whitespace-nowrap text-xl font-semibold tracking-[0.18em] text-white/55 transition-colors duration-300 hover:text-white md:text-2xl">
                {partner}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-brand-red/80" aria-hidden />
            </span>
          ))}
        </div>
      </div>

      <div className="mt-3 overflow-hidden py-2">
        <div className="partner-marquee-reverse flex w-max items-center gap-10 md:gap-14">
          {loop.map((partner, index) => (
            <span
              key={`rev-${partner}-${index}`}
              className="flex items-center gap-10 md:gap-14"
            >
              <span className="font-display whitespace-nowrap text-xl font-semibold tracking-[0.18em] text-white/35 transition-colors duration-300 hover:text-white/80 md:text-2xl">
                {partner}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-white/20" aria-hidden />
            </span>
          ))}
        </div>
      </div>

      {showCta ? (
        <div className="mt-10 flex justify-center">
          <Link
            href={ctaHref}
            className="inline-flex items-center gap-2 border border-white/25 px-5 py-3 text-sm font-semibold text-white transition hover:border-brand-red hover:bg-brand-red"
          >
            {ctaLabel}
            <span aria-hidden>→</span>
          </Link>
        </div>
      ) : null}
    </div>
  );
}
