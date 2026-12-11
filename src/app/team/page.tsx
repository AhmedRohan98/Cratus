import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { TeamPortrait } from "@/components/TeamPortrait";
import { teamMembers, type TeamMember } from "@/lib/data";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the Cratus team behind engineered enclosures and intelligent protection for telecom, energy and industrial sites.",
};

function TeamProfile({ member }: { member: TeamMember }) {
  const initials = member.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((name) => name[0])
    .join("");
  const linkedin = member.socials?.linkedin;

  return (
    <article className="grid h-full grid-cols-[auto_minmax(0,1fr)] items-start gap-x-4 gap-y-4 rounded-xl border border-line bg-surface-elevated p-5 shadow-sm sm:gap-x-5 sm:p-6">
      <TeamPortrait key={member.image} src={member.image} initials={initials} />
      <header className="self-center">
        <h3 className="font-display text-xl leading-tight font-semibold text-steel sm:text-2xl">
          {member.name}
        </h3>
        <p className="mt-1 text-sm leading-snug font-semibold text-accent">{member.role}</p>
      </header>
      <div className="col-span-full border-t border-line/60 pt-4 sm:col-start-2">
        <p className="text-sm leading-relaxed text-muted">{member.bio}</p>
        {linkedin && /^https:\/\/(?:[a-z]+\.)?linkedin\.com\//i.test(linkedin) ? (
          <a
            href={linkedin}
            aria-label={`${member.name} on LinkedIn`}
            className="mt-2 inline-flex min-h-11 items-center gap-1.5 rounded-sm text-sm font-semibold text-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            LinkedIn <span aria-hidden="true">↗</span>
          </a>
        ) : null}
      </div>
    </article>
  );
}

export default function TeamPage() {
  return (
    <>
      <PageHero
        title="Meet the Cratus team"
        description="The people who design our enclosures, build our monitoring tools, and support deployments in the field."
      />

      <Section tone="surface">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display mb-7 text-2xl font-semibold tracking-tight text-steel sm:text-3xl">
            Leadership and operations
          </h2>
          <ul className="grid gap-4 md:grid-cols-2 lg:gap-5">
            {teamMembers.filter((member) => member.featured).map((member) => (
              <li key={member.id}>
                <TeamProfile member={member} />
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col items-start gap-5 rounded-xl border border-line bg-surface-elevated px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <h2 className="font-display text-xl font-semibold text-steel sm:text-2xl">
              Want to join the team?
            </h2>
            <Button href="/contact" className="shrink-0">Contact us</Button>
          </div>
        </div>
      </Section>
    </>
  );
}
