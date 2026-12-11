import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { CtaBanner } from "@/components/CtaBanner";
import { FadeIn } from "@/components/FadeIn";
import { PageHero } from "@/components/PageHero";
import { Section, SectionHeading } from "@/components/Section";
import { offices, values } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Cratus, cabinet manufacturers and critical infrastructure protection specialists serving telecom, energy and industrial deployments worldwide.",
};

const timeline = [
  {
    year: "Origins",
    text: "Cratus was built to solve a hard outdoor problem: protecting power and telecom assets at remote sites where theft and environment collide.",
  },
  {
    year: "Scale",
    text: "Multi-year frame agreements with leading operators established Cratus as a trusted manufacturing and rollout partner across Pakistan.",
  },
  {
    year: "Platform",
    text: "Physical hardening evolved into an integrated platform (SAFE, SECURE, LOCK, CLIMATE and MONITOR) spanning enclosures and intelligence.",
  },
  {
    year: "Today",
    text: "With UK commercial presence and Islamabad manufacturing, Cratus supports critical infrastructure protection regionally and worldwide.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="A company built to protect critical infrastructure"
        description="Cratus designs, manufactures and deploys engineered enclosures with intelligent protection for telecom towers, energy sites and industrial deployments."
      >
        <Button href="/request-a-meeting">Schedule a Meeting</Button>
      </PageHero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <FadeIn>
            <SectionHeading
              eyebrow="Who We Are"
              title="Enclosure experts for the networks that cannot go dark"
              description="We are a manufacturing and engineering company focused on one outcome: keeping critical outdoor assets secure, monitored and operational."
            />
            <p className="mt-5 text-muted leading-relaxed">
              From standard battery cabinets to six-layer anti-theft systems and
              fully bespoke armored enclosures, every Cratus product is shaped
              by field realities: remote sites, harsh climates, and the need
              for NOC-ready visibility.
            </p>
          </FadeIn>
          <FadeIn delay={120}>
            <div
              className="min-h-[320px] border border-line bg-steel"
              style={{
                backgroundImage:
                  "linear-gradient(160deg, rgba(14,28,38,0.15), rgba(14,28,38,0.55)), url('/facility/fabrication.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
              role="img"
              aria-label="Technicians fabricating cabinets at the Cratus facility"
            />
          </FadeIn>
        </div>
      </Section>

      <Section tone="surface">
        <FadeIn>
          <SectionHeading
            eyebrow="What We Stand For"
            title="Three commitments behind every cabinet"
          />
        </FadeIn>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {values.map((value, index) => (
            <FadeIn key={value.title} delay={index * 90}>
              <article className="h-full border border-line bg-surface-elevated p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                  0{index + 1}
                </p>
                <h3 className="font-display mt-4 text-xl font-semibold text-steel">
                  {value.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {value.description}
                </p>
              </article>
            </FadeIn>
          ))}
        </div>
      </Section>

      <Section>
        <FadeIn>
          <SectionHeading
            eyebrow="Our Path"
            title="From field problem to company platform"
          />
        </FadeIn>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {timeline.map((item, index) => (
            <FadeIn key={item.year} delay={index * 70}>
              <article className="border-l-2 border-accent bg-surface px-6 py-6">
                <h3 className="font-display text-lg font-semibold text-steel">
                  {item.year}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {item.text}
                </p>
              </article>
            </FadeIn>
          ))}
        </div>
      </Section>

      <Section tone="steel">
        <FadeIn>
          <SectionHeading
            light
            eyebrow="Global Footprint"
            title="UK presence. Manufacturing strength. Regional delivery."
            description="Commercial reach from the United Kingdom, fabrication and field capability from Islamabad, built for operators who need reliable partners, not one-off suppliers."
          />
        </FadeIn>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {offices.map((office, index) => (
            <FadeIn key={office.region} delay={index * 80}>
              <div className="border border-white/15 bg-white/5 p-7">
                <h3 className="font-display text-xl font-semibold text-white">
                  {office.region}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/65">
                  {office.address}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </Section>

      <CtaBanner
        heading="Build with a partner who understands the site"
        text="Tell us about your network, energy assets, or industrial deployment. We’ll shape the enclosure and monitoring approach together."
      />
    </>
  );
}
