import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { CtaBanner } from "@/components/CtaBanner";
import { FadeIn } from "@/components/FadeIn";
import { PageHero } from "@/components/PageHero";
import { PartnerStrip } from "@/components/PartnerStrip";
import { PresenceMap } from "@/components/PresenceMap";
import { Section, SectionHeading } from "@/components/Section";
import { partners, projects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore Cratus projects and multi-year frame agreements with leading telecom and energy operators across the region.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="Field-proven with the region’s leading operators"
        description="With a growing presence in Pakistan, Saudi Arabia and beyond, Cratus supports large-scale programmes with security and monitoring solutions for seamless power protection."
      >
        <Button href="/request-a-meeting">Schedule a Meeting</Button>
      </PageHero>

      <Section tone="surface">
        <FadeIn>
          <SectionHeading
            eyebrow="Partners"
            title="Trusted across telecom and energy"
          />
        </FadeIn>
        <FadeIn delay={80}>
          <div className="mt-8">
            <PartnerStrip partners={partners} showCta={false} variant="panel" />
          </div>
        </FadeIn>
      </Section>

      <Section>
        <FadeIn>
          <SectionHeading
            eyebrow="Selected Work"
            title="Multi-year frame agreements and deployments"
            description="Long-term manufacturing and supply partnerships built for critical outdoor infrastructure."
          />
        </FadeIn>
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <FadeIn key={`${project.client}-${project.title}`} delay={index * 40}>
              <article className="flex h-full flex-col border border-line bg-surface-elevated p-6">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                    {project.region}
                  </p>
                  <p className="text-xs text-muted">{project.status}</p>
                </div>
                <h3 className="font-display mt-4 text-xl font-semibold text-steel">
                  {project.client}
                </h3>
                <p className="mt-2 text-sm font-medium text-steel/80">
                  {project.title}
                </p>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">
                  {project.brief}
                </p>
              </article>
            </FadeIn>
          ))}
        </div>
      </Section>

      <PresenceMap />

      <CtaBanner
        heading="Let’s discuss your next programme"
        text="Whether you need a frame agreement or a custom enclosure brief, our team is ready."
      />
    </>
  );
}
