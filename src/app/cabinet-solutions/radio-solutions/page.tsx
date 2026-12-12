import type { Metadata } from "next";
import { SolutionDetailPage } from "@/components/SolutionDetailPage";
import { solutionPages } from "@/lib/solutionPages";

const page = solutionPages["radio-solutions"];

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};

export default function RadioSolutionsPage() {
  return <SolutionDetailPage page={page} />;
}
