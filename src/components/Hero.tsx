import Link from "next/link";
import { siteConfig } from "@/data/site";
import { TrustBadges } from "./TrustBadges";
import { GoogleRating } from "./GoogleRating";
import { QuoteForm } from "./QuoteForm";

interface HeroProps {
  title?: string;
  subtitle?: string;
  showRating?: boolean;
  backgroundImage?: string;
  compact?: boolean;
  showForm?: boolean;
}

export function Hero({
  title,
  subtitle,
  showRating = true,
  backgroundImage = "/assets/images/hero/hero-home.jpg",
  compact = false,
  showForm = false,
}: HeroProps) {
  return (
    <section className="relative overflow-hidden">
      {/* Background */}
      <div
        className={`absolute inset-0 bg-cover bg-center ${compact ? "min-h-[300px]" : "min-h-[500px] lg:min-h-[600px]"}`}
        style={{ backgroundImage: `url(${backgroundImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-primary-900/70 to-primary-800/50" />

      {/* Content */}
      <div
        className={`relative max-w-7xl mx-auto px-4 ${compact ? "py-16 lg:py-20" : "py-16 lg:py-24"}`}
      >
        <div className={`${showForm ? "grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-center" : ""}`}>
          <div className={`${showForm ? "lg:col-span-3" : "max-w-3xl"}`}>
            {showRating && (
              <div className="mb-6">
                <GoogleRating />
              </div>
            )}

            <h1 className="font-heading font-bold text-white text-3xl md:text-4xl lg:text-5xl xl:text-6xl leading-tight mb-4">
              {title || (
                <>
                  Top-Rated Roofing & Construction Contractor in{" "}
                  <span className="text-primary-300">
                    {siteConfig.city}, {siteConfig.stateAbbr}
                  </span>
                </>
              )}
            </h1>

            {subtitle && (
              <p className="text-primary-100 text-lg md:text-xl mb-6 max-w-2xl">
                {subtitle}
              </p>
            )}

            {!compact && (
              <>
                <div className="mb-8">
                  <TrustBadges />
                </div>

                <p className="text-primary-100 text-base md:text-lg mb-8 max-w-2xl">
                  Professional roofing, construction, and remodeling services for
                  homeowners and businesses in {siteConfig.fullLocation} and
                  surrounding areas.
                </p>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={siteConfig.phoneHref}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-md transition-colors text-base"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    Call Us: {siteConfig.phone}
                  </a>
                </div>
              </>
            )}
          </div>

          {showForm && (
            <div className="lg:col-span-2">
              <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-2xl p-5 lg:p-6 border border-white/20">
                <div className="text-center mb-4">
                  <div className="inline-flex items-center gap-1.5 bg-primary-100 text-primary-700 text-xs font-semibold px-3 py-1 rounded-full mb-3">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    100% Free — No Obligation
                  </div>
                  <h3 className="font-heading font-bold text-lg text-gray-900">
                    Get Your Free Quote Today
                  </h3>
                  <p className="text-gray-500 text-xs mt-1">
                    We&apos;ll get back to you as soon as we can!
                  </p>
                </div>
                <QuoteForm variant="hero" />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
