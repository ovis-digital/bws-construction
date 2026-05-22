import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";
import { ServiceHero } from "@/components/ServiceHero";
import { ServiceFeature } from "@/components/ServiceFeature";
import { QuoteForm } from "@/components/QuoteForm";
import { ReviewsCarousel } from "@/components/ReviewsCarousel";
import { CtaBanner } from "@/components/CtaBanner";
import { FaqAccordion } from "@/components/FaqAccordion";
import { AreasWeServe } from "@/components/AreasWeServe";
import { ProcessSteps } from "@/components/ProcessSteps";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: `${service.title} in ${siteConfig.city}, ${siteConfig.stateAbbr}`,
    description: service.shortDescription,
  };
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <>
      <ServiceHero
        title={service.title}
        backgroundImage={service.heroImage}
      />

      {/* Main content + form */}
      <section className="py-16 lg:py-20 bg-primary-50/30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-12">
            <div className="lg:col-span-3">
              <h2 className="font-heading font-bold text-2xl md:text-3xl text-gray-900 mb-4">
                Transform Your Home with Professional{" "}
                {service.title} in {siteConfig.city}
              </h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-600 text-base leading-relaxed mb-6">
                  {service.fullDescription}
                </p>
              </div>
              <h3 className="font-heading font-semibold text-lg text-gray-900 mb-4 mt-8">
                Our {service.title} Services Include
              </h3>
              <ul className="space-y-3">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary-100 flex items-center justify-center shrink-0 mt-0.5">
                      <svg className="w-3 h-3 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-gray-700 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6">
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
            </div>
            <div className="lg:col-span-2 lg:sticky lg:top-28">
              <QuoteForm />
            </div>
          </div>
        </div>
      </section>

      <ReviewsCarousel
        title={`See What ${siteConfig.city} Homeowners Are Saying`}
        limit={6}
      />

      <ServiceFeature
        title={`Choose Us for Reliable ${service.title} in ${siteConfig.city}`}
        description={`When you hire ${siteConfig.name}, you're choosing dependable service and professional results.`}
        features={service.whyChooseUs}
        imageUrl={service.cardImage}
      />

      <CtaBanner
        title={`Experience Dependable ${service.title} Near You`}
        subtitle={`If you're searching for ${service.title.toLowerCase()} in ${siteConfig.city}, our team is ready to provide consistent, professional care for your property.`}
      />

      {service.faqs.length > 0 && (
        <FaqAccordion items={service.faqs} title={`${service.title} FAQs`} />
      )}

      <AreasWeServe />
      <ProcessSteps />
    </>
  );
}
