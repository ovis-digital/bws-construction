import { Hero } from "@/components/Hero";
import { ServicesGrid } from "@/components/ServicesGrid";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { ReviewsCarousel } from "@/components/ReviewsCarousel";
import { ProcessSteps } from "@/components/ProcessSteps";
import { AreasWeServe } from "@/components/AreasWeServe";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CtaBanner } from "@/components/CtaBanner";

export default function Home() {
  return (
    <>
      <Hero showForm />
      <ServicesGrid limit={6} />
      <WhyChooseUs />
      <ReviewsCarousel />
      <ProcessSteps />
      <AreasWeServe />
      <FaqAccordion />
      <CtaBanner />
    </>
  );
}
