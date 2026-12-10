"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export type CabinetCardData = {
  slug: string;
  name: string;
  label: string;
  tagline: string;
  description: string;
  image: string;
  href: string;
};

function CabinetFlipCard({
  cabinet,
  reduceMotion,
  priority = false,
}: {
  cabinet: CabinetCardData;
  reduceMotion: boolean;
  priority?: boolean;
}) {
  return (
    <div className="group mx-auto w-full max-w-[260px]">
      <div className="[perspective:1200px]">
        <div
          className={`relative h-[260px] w-full transition-transform ease-[cubic-bezier(.2,.8,.2,1)] [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] group-focus-within:[transform:rotateY(180deg)] sm:h-[280px] ${
            reduceMotion ? "duration-0" : "duration-700"
          }`}
        >
          {/* Front: cabinet image */}
          <div className="absolute inset-0 flex items-center justify-center [backface-visibility:hidden]">
            <Image
              src={cabinet.image}
              alt={cabinet.name}
              width={480}
              height={600}
              className="h-full w-full object-contain"
              priority={priority}
            />
          </div>

          {/* Back: details card */}
          <div className="absolute inset-0 overflow-auto rounded-md border border-line border-t-2 border-t-accent bg-surface-elevated p-4 shadow-lg [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <div className="flex h-full min-h-full flex-col">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
                {cabinet.label}
              </p>
              <h3 className="font-display mt-2 text-base font-semibold text-steel">
                {cabinet.name}
              </h3>
              <p className="mt-1.5 text-xs font-medium text-accent">
                {cabinet.tagline}
              </p>
              <p className="mt-3 flex-1 text-xs leading-relaxed text-muted">
                {cabinet.description}
              </p>
              {cabinet.href !== "/cabinet-solutions" ? (
                <Link
                  href={cabinet.href}
                  className="mt-3 inline-flex text-xs font-semibold text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Learn more →
                </Link>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 text-center">
        <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
          {cabinet.label}
        </p>
        <h3 className="font-display mt-1.5 text-sm font-semibold tracking-wide text-steel sm:text-base">
          {cabinet.name}
        </h3>
        <span
          className="mx-auto mt-2.5 block h-px w-8 bg-accent/70 transition-all duration-300 group-hover:w-12"
          aria-hidden
        />
      </div>
    </div>
  );
}

export function CabinetReveal({ cabinets }: { cabinets: readonly CabinetCardData[] }) {
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  return (
    <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {cabinets.map((cabinet, index) => (
        <CabinetFlipCard
          key={cabinet.slug}
          cabinet={cabinet}
          reduceMotion={reduceMotion}
          priority={index === 0}
        />
      ))}
    </div>
  );
}
