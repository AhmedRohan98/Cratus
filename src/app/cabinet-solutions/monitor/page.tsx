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
  title: "Cratus MONITOR",
  description:
    "Cratus MONITOR is an intelligent dashboard for real-time security and power management across protected critical infrastructure sites. Explore the Cratus protection platform and cabinet range.",
};

const capabilities = [
  {
    title: "Live Tracking & Alerts",
    description:
      "Monitor asset security in real time with instant notifications for theft attempts, environmental changes and unauthorized access.",
  },
  {
    title: "Remote Access & Control",
    description:
      "Manage security settings, lock and unlock cabinets, and configure alerts from anywhere via the dashboard.",
  },
  {
    title: "Advanced Analytics & Reporting",
    description:
      "Automated reports, performance analytics and predictive maintenance alerts for operational clarity.",
  },
];

const highlights = [
  "Instant Security Alerts",
  "Remote Access Control",
  "Advanced Data Analytics",
  "Seamless System Integration",
];

export default function MonitorPage() {
  return (
    <>
      <PageHero
        eyebrow="Cratus MONITOR"
        title="Intelligent dashboard for power and security management"
        description="Designed to integrate with Cratus SAFE for live tracking, instant alerts and remote access, with total visibility over protected assets."
      >
        <Button href="/request-a-meeting">Schedule a Meeting</Button>
      </PageHero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <FadeIn>
            <SectionHeading
              eyebrow="Software Layer"
              title="Protecting your power with smart security and real-time monitoring"
              description="Cratus MONITOR enhances operational efficiency with custom reporting, analytics and automated maintenance notifications, while giving NOC teams the control they need."
            />
          </FadeIn>
          <FadeIn delay={100}>
            <ul className="grid gap-3">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="border-l-2 border-accent bg-surface px-5 py-4 text-sm font-semibold text-steel"
                >
                  {item}
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </Section>

      <Section tone="surface">
        <div className="grid gap-6 md:grid-cols-3">
          {capabilities.map((item, index) => (
            <FadeIn key={item.title} delay={index * 80}>
              <article className="h-full border border-line bg-surface-elevated p-7">
                <h3 className="font-display text-xl font-semibold text-steel">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </article>
            </FadeIn>
          ))}
        </div>
      </Section>

      <Section>
        <FadeIn>
          <SectionHeading
            eyebrow="Platform"
            title="An integrated protection stack"
            description="SAFE, SECURE, LOCK and CLIMATE work together as layered defence: physical, electronic and environmental."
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
            description="Reliable power distribution and battery backup, rapid deployment formats, and purpose-built fiber enclosures, adaptable to every infrastructure requirement."
          />
        </FadeIn>
        <CabinetReveal cabinets={cabinets} />
      </Section>

      <CtaBanner
        heading="See MONITOR with your operations in mind"
        text="We’ll walk through alerts, remote lock workflows and reporting for your NOC and field teams."
      />
    </>
  );
}
