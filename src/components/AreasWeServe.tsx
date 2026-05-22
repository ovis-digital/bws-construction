import Link from "next/link";
import { serviceAreas } from "@/data/service-areas";
import { siteConfig } from "@/data/site";

export function AreasWeServe() {
  const allCities = [...serviceAreas.primary, ...serviceAreas.surrounding].sort();

  return (
    <section id="areas-we-serve" className="py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Left - text */}
          <div>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-gray-900 mb-6">
              Areas We Serve
            </h2>
            <p className="text-gray-600 text-base leading-relaxed mb-8">
              {serviceAreas.description}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2 mb-8">
              {allCities.map((city) => (
                <div key={city} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary-500 shrink-0" />
                  <span className="text-sm text-gray-700">{city}</span>
                </div>
              ))}
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-md transition-colors text-sm"
            >
              Get a Free Quote
            </Link>
          </div>

          {/* Right - map */}
          <div className="rounded-lg overflow-hidden min-h-[300px] lg:min-h-[400px]">
            <iframe
              src={siteConfig.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "300px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="BW's Construction Service Area"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
