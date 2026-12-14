import type { Metadata } from "next";
import { CabinetReveal } from "@/components/CabinetReveal";
import { Section } from "@/components/Section";
import { cabinets } from "@/lib/data";

const description =
  "Reliable power distribution and battery backup, rapid deployment formats, and purpose-built fiber enclosures, adaptable to every infrastructure requirement.";

export const metadata: Metadata = {
  title: "Comprehensive Cabinet Solutions",
  description,
};

export default function CabinetSolutionsPage() {
  return (
    <Section tone="surface" className="pt-28! md:pt-36!">
      <header className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">
          Enclosure Range
        </p>
        <h1 className="font-display mt-3 text-3xl font-semibold tracking-tight text-steel md:text-4xl">
          Comprehensive Cabinet Solutions
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">{description}</p>
      </header>
      <CabinetReveal cabinets={cabinets} />
    </Section>
  );
}
