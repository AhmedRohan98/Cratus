import type { Metadata } from "next";
import { SolutionDetailPage } from "@/components/SolutionDetailPage";
import { solutionPages } from "@/lib/solutionPages";

const page = solutionPages["smart-city"];

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};

export default function SmartCityPage() {
  return <SolutionDetailPage page={page} />;
}
