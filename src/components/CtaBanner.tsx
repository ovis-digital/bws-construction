import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/data/site";

interface CtaBannerProps {
  title?: string;
  subtitle?: string;
}

export function CtaBanner({
  title,
  subtitle,
}: CtaBannerProps) {
  return (
    <section className="bg-primary-800 py-12 lg:py-16">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Image
            src="/assets/logo/logo.jpg"
            alt={siteConfig.name}
            width={960}
            height={960}
            className="w-11 h-11 rounded-full"
          />
          <span className="font-heading font-bold text-white text-sm">
            {siteConfig.name}
          </span>
        </div>
        <h2 className="font-heading font-bold text-2xl md:text-3xl text-white mb-3">
          {title || `Experience Quality Roofing & Construction Near You`}
        </h2>
        <p className="text-primary-200 text-base mb-8 max-w-2xl mx-auto">
          {subtitle ||
            `If you're searching for a roofing or construction contractor in ${siteConfig.city}, our team is ready to deliver quality workmanship on your next project. We proudly serve residential and commercial clients throughout ${siteConfig.fullLocation}.`}
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center px-8 py-3.5 bg-primary-500 hover:bg-primary-400 text-white font-semibold rounded-md transition-colors text-base shadow-lg"
        >
          Get a Free Quote
        </Link>
      </div>
    </section>
  );
}
