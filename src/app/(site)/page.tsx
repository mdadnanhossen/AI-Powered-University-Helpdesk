import { Hero } from "@/components/site/hero";
import { Stats } from "@/components/site/stats";
import { HowItWorks } from "@/components/site/how-it-works";
import { Features } from "@/components/site/features";
import { Categories } from "@/components/site/categories";
import { PopularQuestions } from "@/components/site/popular-questions";
import { WhyChoose } from "@/components/site/why-choose";
import { Testimonials } from "@/components/site/testimonials";
import { AnnouncementsPreview } from "@/components/site/announcements-preview";
import { CallToAction } from "@/components/site/cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <HowItWorks />
      <Features />
      <Categories />
      <PopularQuestions />
      <WhyChoose />
      <Testimonials />
      <AnnouncementsPreview />
      <CallToAction />
    </>
  );
}
