import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { TeamReveal } from "@/components/TeamReveal";
import { teamMembers } from "@/lib/data";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the Cratus team behind engineered enclosures and intelligent protection for telecom, energy and industrial sites.",
};

export default function TeamPage() {
  return (
    <div className="bg-surface-elevated">
      <section className="pt-28 pb-10 text-center md:pt-36 md:pb-12">
        <div className="mx-auto max-w-3xl px-5 lg:px-8">
          <h1 className="font-display text-4xl font-semibold tracking-tight text-steel md:text-5xl">
            Meet The Team
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted md:text-lg">
            The people behind Cratus enclosures, monitoring, and field delivery.
          </p>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        {/* Animation off for now. Pass enableAnimation to turn circle → drop → grid back on. */}
        <TeamReveal members={teamMembers} enableAnimation={false} />
      </section>

      <section className="border-t border-line px-5 py-16 text-center lg:px-8">
        <div className="mx-auto max-w-xl">
          <h2 className="font-display text-2xl font-semibold text-steel md:text-3xl">
            Want to join the team?
          </h2>
          <div className="mt-6">
            <Button href="/contact">Contact us</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
