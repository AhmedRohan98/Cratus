import Link from "next/link";
import { Button } from "@/components/Button";
import { CtaBanner } from "@/components/CtaBanner";
import { FadeIn } from "@/components/FadeIn";
import { FigureStrip } from "@/components/FigureStrip";
import { Logo } from "@/components/Logo";
import { PartnerStrip } from "@/components/PartnerStrip";
import { PresenceMap } from "@/components/PresenceMap";
import { Section, SectionHeading } from "@/components/Section";
import { FacilitySection } from "@/components/FacilitySection";
import { UpdateCard } from "@/components/UpdateCard";
import { updates } from "@/lib/updates";
import {
  advancedCards,
  keyFigures,
  partners,
  platformCards,
  protectionFeatures,
  reachFigures,
} from "@/lib/data";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="mesh-bg relative min-h-[100svh] overflow-hidden text-white">
        <div
          className="hero-media absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1513828583688-c898282700f4?auto=format&fit=crop&w=2400&q=80')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-steel-deep via-steel-deep/88 to-steel-deep/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-steel-deep via-transparent to-steel-deep/40" />

        <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-5 pb-16 pt-36 lg:justify-center lg:px-8 lg:pb-24">
          <div className="fade-up">
            <Logo linked={false} size="lg" />
          </div>
          <p className="fade-up fade-up-delay-1 mt-8 text-xs font-semibold uppercase tracking-[0.28em] text-accent-soft">
            Critical Infrastructure Protection
          </p>
          <h1 className="fade-up fade-up-delay-2 font-display mt-5 max-w-4xl text-5xl font-semibold leading-[0.98] tracking-tight md:text-7xl">
            Engineered Enclosures.
            <br />
            Intelligent Protection.
          </h1>
          <p className="fade-up fade-up-delay-3 mt-6 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
            Cratus designs and manufactures standard, armored and anti-theft
            cabinets, with integrated real-time monitoring, for telecom towers,
            energy sites and industrial deployments worldwide.
          </p>
          <div className="fade-up fade-up-delay-3 mt-9 flex flex-wrap gap-3" style={{ animationDelay: "0.42s" }}>
            <Button href="/request-a-meeting">Schedule a Meeting</Button>
            <Button href="/cabinet-solutions" variant="secondary">
              Explore Cabinet Solutions
            </Button>
          </div>
        </div>
        <div className="pulse-line absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-accent/80 to-transparent" />
      </section>

      {/* Key figures / interactive stats bar */}
      <section className="bg-[#f7f8fa] py-10 md:py-12">
        <div className="mx-auto max-w-[1258px] px-5 lg:px-8">
          <FigureStrip figures={keyFigures} />
        </div>
      </section>

      {/* Cabinet solutions intro + features */}
      <Section tone="surface">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:items-start lg:gap-14">
          <FadeIn>
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                eyebrow="Cabinet Solutions"
                title="Protection engineered for the sites that keep networks running"
                description="From standard battery cabinets to six-layer anti-theft systems, from armored enclosures to fully bespoke designs, Cratus protects the power and telecom infrastructure that keeps networks running."
              />
              <div className="mt-8 border-t border-line pt-8">
                <h3 className="font-display text-xl font-semibold text-steel md:text-2xl">
                  The Anti-Theft Armored Cabinets
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">
                  Cratus anti-theft battery and power protection solutions
                  safeguard telecom and energy assets against theft and
                  environmental threats, with real-time monitoring, keyless
                  access and layered security built into every cabinet.
                </p>
              </div>
            </div>
          </FadeIn>

          <div className="divide-y divide-line border-y border-line">
            {protectionFeatures.map((feature, index) => (
              <FadeIn key={feature.title} delay={index * 80}>
                <article className="group grid gap-4 py-7 sm:grid-cols-[4.5rem_1fr] sm:gap-6 sm:py-8">
                  <span className="font-display text-3xl font-semibold tracking-tight text-accent/80 transition-colors group-hover:text-accent sm:text-4xl">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h4 className="font-display text-lg font-semibold text-steel md:text-xl">
                      {feature.title}
                    </h4>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
                      {feature.description}
                    </p>
                    <span
                      className="mt-4 block h-px w-10 origin-left scale-x-100 bg-accent/70 transition-transform duration-300 group-hover:scale-x-150"
                      aria-hidden
                    />
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </Section>

      {/* Advanced protection cards */}
      <Section>
        <FadeIn>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              title="Advanced Protection for Power and Telecom Infrastructure"
              description="Hardened cabinets and intelligent monitoring, designed as one system for critical outdoor sites."
            />
            <Button href="/request-a-meeting" variant="ghost">
              Schedule a Meeting
            </Button>
          </div>
        </FadeIn>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {advancedCards.map((card, index) => (
            <FadeIn key={card.title} delay={index * 90}>
              <article className="group flex h-full flex-col border border-line bg-surface-elevated p-7 transition duration-300 hover:border-steel">
                <div className="mb-8 h-px w-12 bg-accent transition-all duration-300 group-hover:w-20" />
                <h3 className="font-display text-xl font-semibold text-steel">
                  {card.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                  {card.description}
                </p>
                <Link
                  href={card.href}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent transition hover:gap-3"
                >
                  Learn More
                  <span aria-hidden>→</span>
                </Link>
              </article>
            </FadeIn>
          ))}
        </div>
      </Section>

      {/* How it works */}
      <Section tone="steel" className="overflow-hidden">
        <div className="pointer-events-none absolute inset-0 opacity-30 panel-grid" />
        <FadeIn>
          <SectionHeading
            light
            eyebrow="How It Works"
            title="Six layers of advanced security"
            description="Built on six layers of advanced security that protect critical power infrastructure from theft and tampering. Drill-resistant and flame-proof materials, a triple-locking mechanism, and reinforced structural integrity withstand forced entry, while vibration sensors, real-time alerts, emergency hooter, torch sensor, keyless entry and emergency exhaust provide proactive protection."
          />
        </FadeIn>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {platformCards.map((card, index) => (
            <FadeIn key={card.name} delay={index * 80}>
              <Link
                href={card.href}
                className="block h-full border border-white/15 bg-white/5 p-6 transition hover:border-accent/60 hover:bg-white/10"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-soft">
                  0{index + 1}
                </p>
                <h3 className="font-display mt-4 text-xl font-semibold text-white">
                  {card.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/65">
                  {card.description}
                </p>
              </Link>
            </FadeIn>
          ))}
        </div>
      </Section>

      {/* Our reach */}
      <Section tone="surface">
        <FadeIn>
          <SectionHeading
            eyebrow="Our Reach"
            title="A company built for critical infrastructure at scale"
            description="Manufacturing depth, regional partnerships, and multi-year operator relationships across telecom and energy."
          />
        </FadeIn>
        <div className="mt-12">
          <FadeIn>
            <FigureStrip figures={reachFigures} />
          </FadeIn>
        </div>
      </Section>

      {/* Trusted operators */}
      <section className="mesh-bg relative overflow-hidden py-16 md:py-24">
        <div className="pointer-events-none absolute inset-0 opacity-40">
          <div className="absolute left-1/2 top-0 h-48 w-[36rem] -translate-x-1/2 rounded-full bg-brand-red/15 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <FadeIn>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-red">
                Trust
              </p>
              <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl">
                Trusted by the Region&apos;s Leading Operators
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/65 md:text-lg">
                Multi-year frame agreements with Telenor, Jazz, PTCL, Engro
                Enfrashare, edotco, Huawei, Infralectric, REON Energy and ATL.
              </p>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={120}>
          <div className="relative mt-12 md:mt-16">
            <PartnerStrip partners={partners} />
          </div>
        </FadeIn>
      </section>

      <PresenceMap />

      <FacilitySection />

      <Section id="updates" tone="surface" className="scroll-mt-20">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <SectionHeading
            title="Cratus Updates"
            description="Product stories, photo galleries, news and events from Cratus."
          />
          <Button href="/updates" variant="ghost">View all updates</Button>
        </div>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {updates.slice(0, 3).map((update) => (
            <li key={update.slug}><UpdateCard update={update} /></li>
          ))}
        </ul>
      </Section>

      <CtaBanner />
    </>
  );
}
