import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { UpdateCard } from "@/components/UpdateCard";
import { updates } from "@/lib/updates";

export const metadata: Metadata = {
  title: "Latest from Cratus",
  description: "Browse product stories, galleries, news and events from Cratus.",
};

export default function UpdatesPage() {
  return (
    <>
      <PageHero title="Latest from Cratus" description={metadata.description ?? undefined} />
      <Section tone="surface">
        <h2 className="sr-only">All updates</h2>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {updates.map((update) => (
            <li key={update.slug}><UpdateCard update={update} /></li>
          ))}
        </ul>
      </Section>
    </>
  );
}
