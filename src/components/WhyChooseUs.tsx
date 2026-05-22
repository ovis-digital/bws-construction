import { siteConfig } from "@/data/site";
import { QuoteForm } from "./QuoteForm";

export function WhyChooseUs() {
  return (
    <section className="py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Left - content */}
          <div>
            <p className="text-primary-600 font-semibold text-sm uppercase tracking-wider mb-2">
              Why Choose Us
            </p>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-gray-900 mb-6">
              Top Roofing & Construction Contractor in{" "}
              {siteConfig.city}, {siteConfig.stateAbbr}
            </h2>
            <p className="text-gray-600 text-base leading-relaxed mb-6">
              {siteConfig.name} delivers unparalleled workmanship and premier
              customer service on every roofing and construction project. Our
              commitment to quality craftsmanship and on-time completion has
              made us the go-to contractor for homeowners and businesses
              throughout {siteConfig.fullLocation} and surrounding areas.
            </p>
            <p className="text-gray-600 text-base leading-relaxed mb-8">
              Every project we take on is treated with the same care and
              attention we&apos;d give our own home. That&apos;s not just a
              slogan — it&apos;s why our customers keep coming back.
            </p>

            <div className="space-y-3 mb-8">
              {[
                "Licensed, bonded & insured",
                "5-star rated on Google",
                "Free estimates & roof inspections",
                "On-time project completion",
                "Residential & commercial service",
                "Locally owned & operated in North Idaho",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary-100 flex items-center justify-center shrink-0">
                    <svg className="w-3 h-3 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-700 text-sm">{item}</span>
                </div>
              ))}
            </div>

            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-2 px-5 py-2.5 border-2 border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white font-semibold rounded-md transition-colors text-sm"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              {siteConfig.phone}
            </a>
          </div>

          {/* Right - form */}
          <div className="lg:sticky lg:top-28">
            <QuoteForm />
          </div>
        </div>
      </div>
    </section>
  );
}
