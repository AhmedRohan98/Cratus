import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { CtaBanner } from "@/components/CtaBanner";
import { FadeIn } from "@/components/FadeIn";
import { FaqList } from "@/components/FaqList";
import { PageHero } from "@/components/PageHero";
import { Section, SectionHeading } from "@/components/Section";
import { faqs } from "@/lib/data";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about Cratus cabinets, anti-theft systems, monitoring, installation and customisation.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Answers for operators and infrastructure partners"
        description="Find out how Cratus enhances security, improves monitoring and simplifies access control for power infrastructure."
      >
        <Button href="/contact" variant="secondary">
          Contact Us
        </Button>
      </PageHero>

      <Section>
        <FadeIn>
          <SectionHeading
            eyebrow="Common Questions"
            title="Clarity before you specify"
            description="From weather ratings to rollout speed — practical answers from the field."
          />
        </FadeIn>
        <div className="mt-10">
          <FadeIn delay={80}>
            <FaqList items={faqs} />
          </FadeIn>
        </div>
      </Section>

      <CtaBanner
        heading="Still have a question?"
        text="Speak with our team about your sites, specs and monitoring requirements."
      />
    </>
  );
}
