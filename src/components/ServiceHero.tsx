import Link from "next/link";
import { siteConfig } from "@/data/site";
import { TrustBadges } from "./TrustBadges";
import { GoogleRating } from "./GoogleRating";

interface ServiceHeroProps {
  title: string;
  backgroundImage?: string;
}

export function ServiceHero({ title, backgroundImage }: ServiceHeroProps) {
  return (
    <section className="relative overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${backgroundImage || "/assets/images/hero/hero-services.jpg"})`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-primary-900/85 to-primary-800/70" />

      <div className="relative max-w-7xl mx-auto px-4 py-16 lg:py-24">
        <div className="max-w-3xl">
          <div className="mb-4">
            <GoogleRating />
          </div>
          <h1 className="font-heading font-bold text-white text-3xl md:text-4xl lg:text-5xl leading-tight mb-4">
            {title} in{" "}
            <span className="text-primary-300">
              {siteConfig.city}, {siteConfig.stateAbbr}
            </span>
          </h1>
          <div className="mb-6">
            <TrustBadges />
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 bg-primary-500 hover:bg-primary-400 text-white font-semibold rounded-md transition-colors shadow-lg text-base"
            >
              Get a Free Quote
            </Link>
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold rounded-md transition-colors border border-white/20 text-base"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              {siteConfig.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
