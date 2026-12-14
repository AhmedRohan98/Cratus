import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { FacilitySection } from "@/components/FacilitySection";
import { FacilityVisitForm } from "@/components/FacilityVisitForm";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";

export const metadata: Metadata = {
  title: "Cratus Facility",
  description: "See how Cratus designs, fabricates, assembles and tests telecom cabinets at its 100,000 sq. ft. facility in Humak, Islamabad.",
};

const facilityVideos = [
  { title: "Commissioning the new panel bender", href: "https://www.linkedin.com/feed/update/urn:li:activity:7480219287648137216" },
  { title: "Cabinet resistance testing", href: "https://www.linkedin.com/feed/update/urn:li:activity:7447696764704342016" },
];

export default function CratusFacilityPage() {
  return (
    <>
      <PageHero
        title="Our Facility: Humak, Islamabad"
        description="Sheet metal goes in. Smart, theft-resistant telecom cabinets come out."
      >
        <Button href="#facility-visit">Request facility visit</Button>
      </PageHero>

      <Section tone="surface">
        <div className="max-w-3xl space-y-5 text-lg leading-relaxed text-steel">
          <p>
            At our 100,000 sq. ft. facility in Humak, Islamabad, our engineers and technicians design,
            fabricate, assemble and test every cabinet, built around the conditions our partners
            actually face in the field. Inaugurated in July 2025 with leaders from across Pakistan&apos;s
            telecom sector in attendance, the facility supports operators and tower companies at
            home and our growing export work abroad.
          </p>
          <p>
            Local manufacturing means faster turnaround, closer control over quality, and the
            flexibility to customise. We prove it one deployment at a time.
          </p>
        </div>
      </Section>

      <FacilitySection />

      <Section tone="surface">
        <h2 className="font-display text-3xl font-semibold text-steel">Facility videos</h2>
        <ul className="mt-6 max-w-3xl divide-y divide-line border-y border-line">
          {facilityVideos.map(({ title, href }) => (
            <li key={href}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-wrap items-center justify-between gap-2 rounded-sm py-4 font-semibold text-steel hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
              >
                {title}
                <span className="text-sm text-accent">Watch on LinkedIn ↗</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="facility-visit" className="scroll-mt-20">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold text-steel">Request a facility visit</h2>
          <div className="mt-6">
            <FacilityVisitForm />
          </div>
        </div>
      </Section>
    </>
  );
}
