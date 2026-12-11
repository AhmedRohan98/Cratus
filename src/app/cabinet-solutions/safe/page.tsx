import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/Button";
import { CtaBanner } from "@/components/CtaBanner";
import { FadeIn } from "@/components/FadeIn";
import { PageHero } from "@/components/PageHero";
import { Section, SectionHeading } from "@/components/Section";
import { platformCards, protectionFeatures } from "@/lib/data";

export const metadata: Metadata = {
  title: "Cratus SAFE",
  description:
    "Cratus SAFE delivers six layers of advanced security for anti-theft battery and power cabinets protecting critical infrastructure.",
};

const layers = [
  "Drill-resistant construction",
  "Flame-proof materials",
  "Triple-locking mechanism",
  "Reinforced structural integrity",
  "Integrated vibration & torch sensing",
  "Keyless entry with emergency exhaust",
];

export default function SafePage() {
  return (
    <>
      <PageHero
        eyebrow="Cratus SAFE"
        title="Six layers of theft protection"
        description="Cratus SAFE is designed with six layers of advanced security to safeguard critical power infrastructure from theft and tampering."
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/request-a-meeting">Schedule a Meeting</Button>
          <Button href="/cabinet-solutions/monitor" variant="secondary">
            Explore MONITOR
          </Button>
        </div>
      </PageHero>

      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <FadeIn>
            <SectionHeading
              eyebrow="Physical + Intelligent"
              title="Hardened where it matters. Alert when it counts."
              description="Drill-resistant and flame-proof materials, a triple-locking mechanism, and reinforced structure withstand forced entry. Vibration sensors, real-time alerts, emergency hooter, torch sensor, keyless entry and emergency exhaust provide proactive protection."
            />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {layers.map((layer) => (
                <li
                  key={layer}
                  className="border border-line bg-surface px-4 py-4 text-sm font-medium text-steel"
                >
                  {layer}
                </li>
              ))}
            </ul>
          </FadeIn>
          <FadeIn delay={100}>
            <div className="relative mx-auto flex max-w-lg items-center justify-center">
              <Image
                src="/cabinets/safe-antitheft.png"
                alt="Cratus SAFE anti-theft armored cabinet with door open"
                width={935}
                height={935}
                className="h-auto w-full object-contain"
                priority
              />
            </div>
          </FadeIn>
        </div>
      </Section>

      <Section tone="surface">
        <FadeIn>
          <SectionHeading
            title="Built into every armored cabinet"
            description="Multi-layered protection, smart detection and real-time control, engineered as one system."
          />
        </FadeIn>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {protectionFeatures.map((feature, index) => (
            <FadeIn key={feature.title} delay={index * 80}>
              <article className="h-full border border-line bg-surface-elevated p-6">
                <h3 className="font-semibold text-steel">{feature.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {feature.description}
                </p>
              </article>
            </FadeIn>
          ))}
        </div>
      </Section>

      <Section>
        <FadeIn>
          <SectionHeading
            eyebrow="Platform Modules"
            title="SAFE works with SECURE, LOCK and CLIMATE"
          />
        </FadeIn>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {platformCards.map((card) => (
            <div
              key={card.name}
              className="border border-line bg-surface-elevated p-5"
            >
              <h3 className="font-display font-semibold text-steel">
                {card.name}
              </h3>
              <p className="mt-2 text-sm text-muted">{card.description}</p>
            </div>
          ))}
        </div>
      </Section>

      <CtaBanner
        heading="Specify Cratus SAFE for your sites"
        text="Share battery types, rectifier specs and site conditions. We’ll engineer the protection stack to match."
      />
    </>
  );
}
