import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { reviews } from "@/data/reviews";
import { ReviewCard } from "@/components/ReviewCard";
import { siteConfig } from "@/data/site";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Customer Reviews",
  description: `Read what our customers say about ${siteConfig.name}. Five-star reviews from homeowners in ${siteConfig.fullLocation}.`,
};

export default function ReviewsPage() {
  return (
    <>
      <Hero
        title="Customer Reviews"
        subtitle={`See why homeowners and businesses in ${siteConfig.city} trust us with their properties.`}
        compact
        showRating
        backgroundImage="/assets/images/hero/hero-about.jpg"
      />

      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-gray-900 mb-2">
              What Our Customers Say
            </h2>
            <p className="text-gray-600 text-base">
              {siteConfig.googleReviewCount}+ five-star reviews from satisfied
              customers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review, i) => (
              <div key={i} className="flex">
                <ReviewCard review={review} />
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href={siteConfig.googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-md transition-colors text-sm"
            >
              Leave Us a Review on Google
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
