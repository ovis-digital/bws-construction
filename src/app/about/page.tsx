import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { siteConfig } from "@/data/site";
import { ReviewsCarousel } from "@/components/ReviewsCarousel";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${siteConfig.name} — the roofing and construction contractor of choice in ${siteConfig.fullLocation}. Licensed, bonded, and insured.`,
};

export default function AboutPage() {
  return (
    <>
      <Hero
        title={`About ${siteConfig.name}`}
        subtitle="The roofing and construction contractor of choice in North Idaho."
        compact
        showRating={false}
        backgroundImage="/assets/images/hero/hero-about.jpg"
      />

      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <p className="text-primary-600 font-semibold text-sm uppercase tracking-wider mb-2">
                Our Story
              </p>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-gray-900 mb-6">
                Quality Craftsmanship You Can Trust
              </h2>
              <div className="space-y-4 text-gray-600 text-base leading-relaxed">
                <p>
                  At {siteConfig.name}, we&apos;re proud to be North
                  Idaho&apos;s trusted choice for professional roofing,
                  construction, and remodeling services. Our commitment to
                  precision, quality materials, and customer satisfaction sets us
                  apart from the competition.
                </p>
                <p>
                  Based in Kendrick, Idaho, we serve homeowners and businesses
                  across the region with everything from architectural shingle
                  and metal roof installations to custom decks, shops, and full
                  home remodels. We use our industry knowledge and the highest
                  quality materials to deliver outstanding results on every
                  project.
                </p>
                <p>
                  Our goal is simple: to exceed your expectations with quality
                  craftsmanship and on-time completion. We believe every home
                  deserves to look its best and stand strong against North
                  Idaho&apos;s seasons — and we&apos;re here to make that
                  happen.
                </p>
              </div>
            </div>
            <div className="bg-primary-100 rounded-lg aspect-[4/3] flex items-center justify-center">
              <div
                className="w-full h-full bg-cover bg-center rounded-lg"
                style={{
                  backgroundImage:
                    "url(/assets/images/misc/about-team.jpg)",
                }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-gray-900 mb-2">
              Why Choose {siteConfig.name}?
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Licensed, Bonded & Insured",
                desc: "Fully licensed, bonded, and insured for your complete peace of mind.",
              },
              {
                title: "5-Star Rated",
                desc: "Consistently rated 5 stars by our customers for quality work and professionalism.",
              },
              {
                title: "Free Estimates & Inspections",
                desc: "We provide free, no-obligation estimates and roof inspections for all services.",
              },
              {
                title: "Locally Owned",
                desc: `Proudly owned and operated right here in ${siteConfig.city}.`,
              },
              {
                title: "PABCO Preferred Contractor",
                desc: "Certified PABCO Preferred Contractor with Home Advisor Top Rated and Elite Service designations.",
              },
              {
                title: "On-Time Completion",
                desc: "We maintain clear communication and deliver projects on schedule.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-lg p-6 shadow-sm border border-gray-100"
              >
                <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center mb-3">
                  <svg className="w-5 h-5 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-heading font-semibold text-gray-900 mb-1">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ReviewsCarousel />

      <section className="py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-gray-900 mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-gray-600 text-lg mb-8">
            Contact us today for a free estimate. We&apos;d love to show you
            why so many homeowners in {siteConfig.city} trust us with
            their projects.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-md transition-colors"
            >
              Get a Free Quote
            </Link>
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white font-semibold rounded-md transition-colors"
            >
              Call {siteConfig.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
