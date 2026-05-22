import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { PortfolioGallery } from "@/components/PortfolioGallery";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "See examples of our roofing, construction, and remodeling work in North Idaho. Browse our portfolio of completed projects.",
};

export default function OurWorkPage() {
  return (
    <>
      <Hero
        title="See Our Work"
        subtitle="Browse our portfolio of completed projects throughout North Idaho."
        compact
        showRating={false}
        backgroundImage="/assets/images/hero/hero-home.jpg"
      />

      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-gray-900 mb-2">
              Our Portfolio
            </h2>
            <p className="text-gray-600 text-base">
              A selection of our recent roofing, construction, and remodeling
              projects.
            </p>
          </div>
          <PortfolioGallery />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
