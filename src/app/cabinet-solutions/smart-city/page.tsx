import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { CtaBanner } from "@/components/CtaBanner";
import { FadeIn } from "@/components/FadeIn";
import { PageHero } from "@/components/PageHero";
import { Section, SectionHeading } from "@/components/Section";
import { solutionPages } from "@/lib/solutionPages";

const page = solutionPages["smart-city"];

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};

export default function SmartCityPage() {
  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        description={page.description}
      >
        <Button href="/request-a-meeting">Schedule a Meeting</Button>
      </PageHero>

      <Section>
        <FadeIn>
          <SectionHeading title="Cabinets for connected urban infrastructure" />
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted">
            {page.body}
          </p>
        </FadeIn>
      </Section>

      <CtaBanner />
    </>
  );
}
