import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { ContactForm } from "@/components/ContactForm";
import { FadeIn } from "@/components/FadeIn";
import { PageHero } from "@/components/PageHero";
import { Section, SectionHeading } from "@/components/Section";
import { contactEmail, offices } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Cratus for cabinet solutions, monitoring, frame agreements and critical infrastructure protection enquiries.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to the Cratus team"
        description="Reach us for product specifications, custom engineering, rollouts or partnership discussions."
      >
        <Button href="/request-a-meeting" variant="secondary">
          Schedule a Meeting
        </Button>
      </PageHero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <FadeIn>
            <SectionHeading
              eyebrow="Get in Touch"
              title="Offices and direct contact"
            />
            <a
              href={`mailto:${contactEmail}`}
              className="mt-6 inline-block text-lg font-semibold text-accent"
            >
              {contactEmail}
            </a>
            <ul className="mt-8 space-y-5">
              {offices.map((office) => (
                <li key={office.region} className="border-l-2 border-accent pl-4">
                  <p className="font-semibold text-steel">{office.region}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {office.address}
                  </p>
                </li>
              ))}
            </ul>
          </FadeIn>

          <FadeIn delay={100}>
            <div className="border border-line bg-surface p-6 md:p-8">
              <h2 className="font-display text-2xl font-semibold text-steel">
                Send a message
              </h2>
              <p className="mt-2 text-sm text-muted">
                Share a brief note and we’ll route it to the right team.
              </p>
              <div className="mt-6">
                <ContactForm intent="contact" />
              </div>
            </div>
          </FadeIn>
        </div>
      </Section>
    </>
  );
}
