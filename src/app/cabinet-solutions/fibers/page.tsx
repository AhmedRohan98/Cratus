import type { Metadata } from "next";
import { SolutionDetailPage } from "@/components/SolutionDetailPage";
import { solutionPages } from "@/lib/solutionPages";

const page = solutionPages.fibers;

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};

export default function FibersPage() {
  return <SolutionDetailPage page={page} />;
}
