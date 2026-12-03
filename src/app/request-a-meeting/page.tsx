import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { FadeIn } from "@/components/FadeIn";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { contactEmail } from "@/lib/data";

export const metadata: Metadata = {
  title: "Schedule a Meeting",
  description:
    "Schedule a meeting with Cratus to discuss cabinet solutions, anti-theft systems, monitoring and infrastructure rollouts.",
};

export default function RequestMeetingPage() {
  return (
    <>
      <PageHero
        eyebrow="Schedule a Meeting"
        title="Let’s design protection for your sites"
        description="Book time with our team to discuss enclosure requirements, monitoring integration or a multi-site rollout."
      />

      <Section>
        <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <FadeIn>
            <div>
              <h2 className="font-display text-2xl font-semibold text-steel">
                What to expect
              </h2>
              <ul className="mt-5 space-y-4 text-sm leading-relaxed text-muted">
                <li className="border-l-2 border-accent pl-4">
                  A focused conversation on your sites, threat profile and
                  cabinet requirements.
                </li>
                <li className="border-l-2 border-accent pl-4">
                  Guidance on SAFE / SECURE / LOCK / CLIMATE and MONITOR fit.
                </li>
                <li className="border-l-2 border-accent pl-4">
                  Next steps for custom engineering or frame-agreement supply.
                </li>
              </ul>
              <p className="mt-8 text-sm text-muted">
                Prefer email?{" "}
                <a
                  href={`mailto:${contactEmail}`}
                  className="font-semibold text-accent"
                >
                  {contactEmail}
                </a>
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={100}>
            <div className="border border-line bg-surface p-6 md:p-8">
              <h2 className="font-display text-2xl font-semibold text-steel">
                Request a meeting
              </h2>
              <p className="mt-2 text-sm text-muted">
                Share a few details and we’ll confirm a suitable time.
              </p>
              <div className="mt-6">
                <ContactForm intent="meeting" />
              </div>
            </div>
          </FadeIn>
        </div>
      </Section>
    </>
  );
}
