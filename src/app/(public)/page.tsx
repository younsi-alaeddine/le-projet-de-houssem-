import { generatePageMetadata } from "@/components/seo/json-ld";
import { HeroSection } from "@/components/home/hero-section";
import { StatsSection } from "@/components/home/stats-section";
import { FeaturedWork } from "@/components/home/featured-work";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { ContactCta } from "@/components/home/contact-cta";

export const metadata = generatePageMetadata({
  title: "Luxury Photography in Djerba",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <FeaturedWork />
      <TestimonialsSection />
      <ContactCta />
    </>
  );
}
