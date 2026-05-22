import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { QuoteForm } from "@/components/QuoteForm";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${siteConfig.name} for a free roofing or construction estimate in ${siteConfig.fullLocation}. Call ${siteConfig.phone} or fill out our online form.`,
};

export default function ContactPage() {
  return (
    <>
      <Hero
        title="Contact Us"
        subtitle="Get in touch for a free estimate. We'd love to hear from you!"
        compact
        showRating={false}
        backgroundImage="/assets/images/hero/hero-services.jpg"
      />

      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
            {/* Contact info */}
            <div>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-gray-900 mb-6">
                Get In Touch
              </h2>
              <p className="text-gray-600 text-base leading-relaxed mb-8">
                Ready to get started on your project? Contact us today for a free,
                no-obligation estimate. Our team is standing by to help you with
                all your roofing, construction, and remodeling needs.
              </p>

              <div className="space-y-6">
                <ContactItem
                  icon={<PhoneIcon />}
                  label="Phone"
                  value={siteConfig.phone}
                  href={siteConfig.phoneHref}
                />
                <ContactItem
                  icon={<EmailIcon />}
                  label="Email"
                  value={siteConfig.email}
                  href={siteConfig.emailHref}
                />
                <ContactItem
                  icon={<ClockIcon />}
                  label="Hours"
                  value={siteConfig.hours}
                />
                <ContactItem
                  icon={<MapIcon />}
                  label="Service Area"
                  value={`${siteConfig.fullLocation} & Surrounding Areas`}
                />
                <ContactItem
                  icon={<ShieldIcon />}
                  label="License"
                  value={siteConfig.license}
                />
              </div>

              {/* Map */}
              <div className="mt-8 rounded-lg overflow-hidden">
                <iframe
                  src={siteConfig.mapEmbedUrl}
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="BW's Construction Service Area"
                />
              </div>
            </div>

            {/* Form */}
            <div className="lg:sticky lg:top-28">
              <QuoteForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function ContactItem({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="flex items-start gap-4">
      <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center text-primary-600 shrink-0">
        {icon}
      </div>
      <div>
        <div className="text-xs text-gray-500 uppercase tracking-wider font-medium mb-0.5">
          {label}
        </div>
        <div className="text-gray-900 font-medium">{value}</div>
      </div>
    </div>
  );

  if (href) {
    return (
      <a href={href} className="block hover:bg-gray-50 rounded-lg p-2 -m-2 transition-colors">
        {content}
      </a>
    );
  }
  return <div className="p-2 -m-2">{content}</div>;
}

function PhoneIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function MapIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  );
}
