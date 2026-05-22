import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { ServicesGrid } from "@/components/ServicesGrid";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Professional roofing, construction, and remodeling services in North Idaho. From architectural shingles to custom decks, we do it all.",
};

export default function ServicesPage() {
  return (
    <>
      <Hero
        title="Our Services"
        subtitle="From roofing to full home remodels, we deliver quality craftsmanship on every project."
        compact
        showRating={false}
        backgroundImage="/assets/images/hero/hero-services.jpg"
      />
      <ServicesGrid showViewAll={false} title="" subtitle="" />
      <CtaBanner />
    </>
  );
}
