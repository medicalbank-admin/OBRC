import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { ResearchBrowser } from "@/components/research-browser";

export const metadata: Metadata = {
  title: "Research Repository",
  description: "Search OBRC's public catalogue of biomedical and health research records."
};

export default function ResearchPage() {
  return <main>
    <PageHero eyebrow="SCHOLARLY WORK" title="OBRC Research Repository" description="Discover research records across biomedical, health and related life sciences, with clear identifiers and transparent record-status labels." />
    <section className="content-section"><ResearchBrowser /></section>
  </main>;
}
