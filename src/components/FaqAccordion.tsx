import { faqs as defaultFaqs, type FaqItem as FaqItemType } from "@/data/faqs";
import { FaqItem } from "./FaqItem";

interface FaqAccordionProps {
  items?: FaqItemType[];
  title?: string;
}

export function FaqAccordion({
  items,
  title = "FAQs",
}: FaqAccordionProps) {
  const faqItems = items || defaultFaqs;

  return (
    <section className="py-16 lg:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Left - image */}
          <div className="hidden lg:block bg-primary-200 rounded-lg overflow-hidden aspect-[4/3]">
            <div
              className="w-full h-full bg-cover bg-center"
              style={{
                backgroundImage: "url(/assets/images/misc/faq-image.jpg)",
              }}
            />
          </div>

          {/* Right - accordion */}
          <div>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-gray-900 mb-8">
              {title}
            </h2>
            <div className="space-y-3">
              {faqItems.map((faq, i) => (
                <FaqItem key={i} faq={faq} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
