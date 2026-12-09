import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/Button";
import { CabinetReveal } from "@/components/CabinetReveal";
import { CtaBanner } from "@/components/CtaBanner";
import { FadeIn } from "@/components/FadeIn";
import { PageHero } from "@/components/PageHero";
import { Section, SectionHeading } from "@/components/Section";
import { cabinets, platformCards } from "@/lib/data";

export const metadata: Metadata = {
  title: "Cabinet Solutions",
  description:
    "Explore Cratus cabinet solutions — standard, armored, anti-theft, prefabricated, FTTH and intelligent monitoring for critical infrastructure.",
};

export default function CabinetSolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Cabinet Solutions"
        title="Standard, armored, anti-theft — and how you envision"
        description="From reliable battery backup to six-layer theft protection and NOC-ready monitoring, Cratus builds enclosure systems for telecom, energy and industrial sites."
      >
        <Button href="/request-a-meeting">Schedule a Meeting</Button>
      </PageHero>

      <Section>
        <FadeIn>
          <SectionHeading
            eyebrow="Platform"
            title="An integrated protection stack"
            description="SAFE, SECURE, LOCK and CLIMATE work together as layered defence — physical, electronic and environmental."
          />
        </FadeIn>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {platformCards.map((card, index) => (
            <FadeIn key={card.name} delay={index * 70}>
              <Link
                href={card.href}
                className="block h-full border border-line bg-surface-elevated p-6 transition hover:border-steel"
              >
                <h3 className="font-display text-lg font-semibold text-steel">
                  {card.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {card.description}
                </p>
              </Link>
            </FadeIn>
          ))}
        </div>
      </Section>

      <Section tone="surface">
        <FadeIn>
          <SectionHeading
            eyebrow="Enclosure Range"
            title="Comprehensive cabinet solutions"
            description="Reliable power distribution and battery backup, rapid deployment formats, and purpose-built fiber enclosures — adaptable to every infrastructure requirement."
          />
        </FadeIn>
        <CabinetReveal>
          {cabinets.map((cabinet) => (
            <article
              key={cabinet.slug}
              className="flex h-full flex-col rounded-md border border-line border-t-2 border-t-accent/60 bg-surface-elevated p-6 shadow-sm sm:p-7"
            >
              <h3 className="font-display text-xl font-semibold text-steel">
                {cabinet.name}
              </h3>
              <p className="mt-2 text-sm font-medium text-accent">
                {cabinet.tagline}
              </p>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">
                {cabinet.description}
              </p>
              {cabinet.slug === "safe" ? (
                <Link
                  href="/cabinet-solutions/safe"
                  className="mt-6 inline-flex text-sm font-semibold text-accent"
                >
                  Learn more →
                </Link>
              ) : null}
            </article>
          ))}
        </CabinetReveal>

        <FadeIn delay={120}>
          <div className="mt-10 border border-line bg-background p-7 md:p-10">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <h3 className="font-display text-2xl font-semibold text-steel">
                  Cratus MONITOR
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Intelligent dashboard software for live tracking, instant
                  alerts, remote access control, analytics and maintenance
                  reporting — integrated with Cratus SAFE.
                </p>
              </div>
              <Button href="/cabinet-solutions/monitor" variant="ghost">
                Explore MONITOR
              </Button>
            </div>
          </div>
        </FadeIn>
      </Section>

      <CtaBanner />
    </>
  );
}
