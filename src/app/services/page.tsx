import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { CtaBanner } from "@/components/CtaBanner";
import { FadeIn } from "@/components/FadeIn";
import { PageHero } from "@/components/PageHero";
import { Section, SectionHeading } from "@/components/Section";
import { services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Cratus services span custom enclosure engineering, manufacturing, large-scale rollouts, installation, monitoring integration and lifecycle support.",
};

const process = [
  {
    step: "01",
    title: "Discover",
    text: "Site conditions, battery and rectifier requirements, threat profile and NOC integration needs.",
  },
  {
    step: "02",
    title: "Design",
    text: "Enclosure architecture, security layers, climate options and monitoring configuration.",
  },
  {
    step: "03",
    title: "Build",
    text: "Manufacturing with quality checks suited to outdoor critical infrastructure.",
  },
  {
    step: "04",
    title: "Deploy",
    text: "Supply, installation and commissioning for single sites or multi-thousand unit programmes.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Engineering, manufacturing and delivery as one partnership"
        description="Cratus supports operators and infrastructure partners from specification through rollout and ongoing monitoring — not just product supply."
      >
        <Button href="/request-a-meeting">Schedule a Meeting</Button>
      </PageHero>

      <Section>
        <FadeIn>
          <SectionHeading
            eyebrow="How We Work"
            title="A clear path from brief to protected site"
          />
        </FadeIn>
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {process.map((item, index) => (
            <FadeIn key={item.step} delay={index * 70}>
              <article className="h-full border border-line bg-surface-elevated p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                  {item.step}
                </p>
                <h3 className="font-display mt-4 text-xl font-semibold text-steel">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {item.text}
                </p>
              </article>
            </FadeIn>
          ))}
        </div>
      </Section>

      <Section tone="surface">
        <FadeIn>
          <SectionHeading
            eyebrow="Capabilities"
            title="Services built around long-term operator relationships"
          />
        </FadeIn>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <FadeIn key={service.title} delay={index * 60}>
              <article className="h-full border border-line bg-surface-elevated p-7">
                <h3 className="font-display text-lg font-semibold text-steel">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {service.description}
                </p>
              </article>
            </FadeIn>
          ))}
        </div>
      </Section>

      <CtaBanner
        heading="Plan your next rollout with Cratus"
        text="Frame agreements, custom builds, or monitoring integration — start with a conversation."
      />
    </>
  );
}
