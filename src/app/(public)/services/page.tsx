import { generatePageMetadata } from "@/components/seo/json-ld";
import { ServicesGrid } from "@/components/services/services-grid";
import { SplitText } from "@/components/animations/split-text";
import { BlurReveal } from "@/components/animations/blur-reveal";
import { prisma } from "@/lib/prisma";

export const metadata = generatePageMetadata({
  title: "Services & Packages",
  path: "/services",
});

const fallbackServices: {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  duration?: string | null;
  features: string[];
  featured: boolean;
}[] = [
  {
    id: "1",
    name: "Essential Session",
    slug: "essential",
    description: "Perfect for portraits and small events.",
    price: 800,
    duration: "2 hours",
    features: ["50 edited photos", "Online gallery", "1 location"],
    featured: false,
  },
  {
    id: "2",
    name: "Premium Wedding",
    slug: "premium-wedding",
    description: "Full-day coverage with cinematic storytelling.",
    price: 3500,
    duration: "Full day",
    features: ["500+ edited photos", "Highlight film", "2 photographers", "Private gallery"],
    featured: true,
  },
  {
    id: "3",
    name: "Commercial Campaign",
    slug: "commercial",
    description: "Brand photography for fashion and architecture.",
    price: 5000,
    duration: "Custom",
    features: ["Full production", "Retouching", "Usage rights", "Drone coverage"],
    featured: false,
  },
];

export default async function ServicesPage() {
  let services = fallbackServices;

  try {
    const dbServices = await prisma.service.findMany({ orderBy: { order: "asc" } });
    if (dbServices.length) services = dbServices;
  } catch {
    // fallback
  }

  return (
    <div className="pt-24 pb-16 sm:pt-32 sm:pb-20">
      <div className="container-luxury">
        <BlurReveal className="mb-12 text-center sm:mb-16">
          <p className="label-caps mb-3 text-gold">Packages</p>
          <SplitText as="h1" className="font-heading text-3xl font-bold sm:text-4xl md:text-5xl">
            Services
          </SplitText>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Tailored photography packages designed for luxury experiences.
          </p>
        </BlurReveal>

        <ServicesGrid services={services} />
      </div>
    </div>
  );
}
