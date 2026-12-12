"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { cabinets } from "@/lib/data";

const INTERVAL_MS = 4200;

export function HeroCabinet() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [animKey, setAnimKey] = useState(0);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (paused || reduceMotion || cabinets.length < 2) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % cabinets.length);
      setAnimKey((key) => key + 1);
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [paused, reduceMotion]);

  const active = cabinets[index];

  const goTo = (next: number) => {
    if (next === index) return;
    setIndex(next);
    setAnimKey((key) => key + 1);
  };

  return (
    <div
      className="relative mx-auto flex w-full max-w-[440px] flex-col items-center lg:max-w-none lg:items-end"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
    >
      <div className="relative flex w-full max-w-[360px] flex-col items-center sm:max-w-[400px] lg:max-w-[480px] xl:max-w-[520px]">
        <div
          key={`tag-${animKey}`}
          className={`mb-4 text-center ${
            reduceMotion ? "" : "hero-tag-in"
          }`}
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-accent-soft">
            {active.label}
          </p>
          <p className="font-display mt-1.5 text-lg font-semibold text-white sm:text-xl">
            {active.name}
          </p>
        </div>

        <div className="relative aspect-[4/5] w-full">
          <div className="absolute bottom-[6%] left-1/2 h-[16%] w-[58%] -translate-x-1/2 rounded-[100%] bg-brand-red/20 blur-3xl" />
          <div className="absolute bottom-[4%] left-1/2 h-5 w-[46%] -translate-x-1/2 rounded-[100%] bg-black/40 blur-xl" />

          <div
            key={`cabinet-${animKey}`}
            className={`absolute inset-0 flex items-center justify-center ${
              reduceMotion ? "" : "hero-slide-in"
            }`}
          >
            <Image
              src={active.image}
              alt={active.name}
              width={720}
              height={900}
              priority={index === 0}
              className="h-full w-full object-contain drop-shadow-[0_24px_50px_rgba(0,0,0,0.5)]"
            />
          </div>
        </div>

        <p
          key={`copy-${animKey}`}
          className={`mt-4 max-w-sm text-center text-sm leading-relaxed text-white/65 ${
            reduceMotion ? "" : "hero-tag-in"
          }`}
        >
          {active.tagline}
        </p>
      </div>

      <div
        className="mt-6 flex flex-wrap items-center justify-center gap-x-1 gap-y-2 lg:justify-end"
        role="tablist"
        aria-label="Cabinet slideshow"
      >
        {cabinets.map((cabinet, i) => {
          const selected = i === index;
          return (
            <button
              key={cabinet.slug}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-label={cabinet.name}
              onClick={() => goTo(i)}
              className={`px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] transition ${
                selected
                  ? "text-accent-soft"
                  : "text-white/40 hover:text-white/70"
              }`}
            >
              {cabinet.label}
              <span
                className={`mt-1 block h-px w-full origin-left transition-transform duration-300 ${
                  selected ? "scale-x-100 bg-accent" : "scale-x-0 bg-transparent"
                }`}
                aria-hidden
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
