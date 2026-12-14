import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { teamMembers, type TeamMember } from "@/lib/data";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the Cratus team behind engineered enclosures and intelligent protection for telecom, energy and industrial sites.",
};

function TeamProfile({ member }: { member: TeamMember }) {
  const linkedin = member.socials?.linkedin;

  return (
    <article className="flex h-full flex-col rounded-xl border border-line bg-surface-elevated p-5 shadow-sm sm:p-6">
      <header className="flex items-center gap-4 sm:gap-5">
        {member.portrait && (
          <Image
            src={member.portrait}
            alt=""
            width={96}
            height={96}
            className="size-18 shrink-0 rounded-lg bg-mist object-cover sm:size-24"
          />
        )}
        <div className="min-w-0">
          <h3 className="font-display text-xl leading-tight font-semibold text-steel sm:text-2xl">
            {member.name}
          </h3>
          <p className="mt-1 text-sm leading-snug font-semibold text-accent">{member.role}</p>
        </div>
      </header>
      <div className="mt-4 border-t border-line/60 pt-4">
        <p className="text-sm leading-relaxed text-muted">{member.bio}</p>
        {linkedin && /^https:\/\/(?:[a-z]+\.)?linkedin\.com\//i.test(linkedin) ? (
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${member.name} on LinkedIn (opens in a new tab)`}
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
        </div>
      </Section>
    </>
  );
}
