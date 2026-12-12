import type { Metadata } from "next";
import { FacilitySection } from "@/components/FacilitySection";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Cratus Facility",
  description: "See how Cratus cabinets are fabricated, assembled and inspected at our Islamabad manufacturing facility.",
};

export default function CratusFacilityPage() {
  return (
    <>
      <PageHero title="Cratus Facility" description={metadata.description ?? undefined} />
      <FacilitySection />
    </>
  );
}
