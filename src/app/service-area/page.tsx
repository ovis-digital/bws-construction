import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { siteConfig } from "@/data/site";
import { serviceAreas } from "@/data/service-areas";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Service Area",
  description: `${siteConfig.name} proudly serves communities across North Idaho. See all the areas we cover.`,
};

export default function ServiceAreaPage() {
  return (
    <>
      <Hero
        title="Areas We Serve"
        subtitle={`Proudly serving communities across North Idaho from our home base in Kendrick.`}
        compact
        showRating={false}
        backgroundImage="/assets/images/hero/hero-home.jpg"
      />

      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
            <div>
              <p className="text-primary-600 font-semibold text-sm uppercase tracking-wider mb-2">
                Local & Trusted
              </p>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-gray-900 mb-6">
                Serving North Idaho &amp; Beyond
              </h2>
              <p className="text-gray-600 text-base leading-relaxed mb-8">
                {serviceAreas.description}
              </p>

              <div className="mb-8">
                <h3 className="font-heading font-semibold text-lg text-gray-900 mb-4">
                  Primary Service Area
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2">
                  {serviceAreas.primary.map((city) => (
                    <div key={city} className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-primary-600 shrink-0" />
                      <span className="text-gray-700 font-medium">{city}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <h3 className="font-heading font-semibold text-lg text-gray-900 mb-4">
                  Surrounding Areas
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2">
                  {serviceAreas.surrounding.map((city) => (
                    <div key={city} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary-400 shrink-0" />
                      <span className="text-sm text-gray-700">{city}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Link
                href="/contact"
                className="inline-flex items-center px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-md transition-colors text-sm"
              >
                Get a Free Quote
              </Link>
            </div>

            <div className="rounded-lg overflow-hidden min-h-[400px] lg:min-h-[500px]">
              <iframe
                src={siteConfig.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "400px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`${siteConfig.name} on Google Maps`}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-gray-900 mb-4">
            Don&apos;t See Your Area?
          </h2>
          <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
            We may still be able to help! Contact us to discuss your project and
            we&apos;ll let you know if we can serve your location.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-md transition-colors"
            >
              Contact Us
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

      <CtaBanner />
    </>
  );
}
