"use client";

import Image from "next/image";
import { FadeIn } from "@/components/FadeIn";
import { Section, SectionHeading } from "@/components/Section";
import { facilityImages } from "@/lib/data";

export function FacilitySection() {
  const [hero, secondary, tertiary] = facilityImages;

  return (
    <Section id="facility" className="scroll-mt-20 overflow-hidden">
      <FadeIn>
        <SectionHeading
          eyebrow="Cratus Facility"
          title="Built where the work happens"
          description="From the Islamabad manufacturing floor, cabinets move through fabrication, joinery and inspection before they reach the sites that keep networks running."
        />
      </FadeIn>

      <div className="mt-12 grid gap-3 md:grid-cols-2 md:grid-rows-2 md:gap-4 md:h-[560px]">
        <FadeIn className="md:row-span-2">
          <figure className="group relative aspect-[16/11] h-full overflow-hidden md:aspect-auto">
            <Image
              src={hero.src}
              alt={hero.alt}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover transition duration-700 motion-safe:group-hover:scale-[1.03]"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-steel-deep/85 via-steel-deep/35 to-transparent px-5 pb-4 pt-16">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/90">
                {hero.caption}
              </p>
            </figcaption>
          </figure>
        </FadeIn>

        <FadeIn delay={90}>
          <figure className="group relative aspect-[16/10] h-full overflow-hidden md:aspect-auto">
            <Image
              src={secondary.src}
              alt={secondary.alt}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover transition duration-700 motion-safe:group-hover:scale-[1.03]"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-steel-deep/85 via-steel-deep/35 to-transparent px-4 pb-3.5 pt-12">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/90">
                {secondary.caption}
              </p>
            </figcaption>
          </figure>
        </FadeIn>

        <FadeIn delay={160}>
          <figure className="group relative aspect-[16/10] h-full overflow-hidden md:aspect-auto">
            <Image
              src={tertiary.src}
              alt={tertiary.alt}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover transition duration-700 motion-safe:group-hover:scale-[1.03]"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-steel-deep/85 via-steel-deep/35 to-transparent px-4 pb-3.5 pt-12">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/90">
                {tertiary.caption}
              </p>
            </figcaption>
          </figure>
        </FadeIn>
      </div>
    </Section>
  );
}
