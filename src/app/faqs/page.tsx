import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Find answers to common questions about our roofing, construction, and remodeling services in North Idaho.",
};

export default function FaqsPage() {
  return (
    <>
      <Hero
        title="Frequently Asked Questions"
        subtitle="Find answers to common questions about our services."
        compact
        showRating={false}
        backgroundImage="/assets/images/hero/hero-about.jpg"
      />
      <FaqAccordion />
      <CtaBanner />
    </>
  );
}
