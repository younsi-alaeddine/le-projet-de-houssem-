import { prisma } from "@/lib/prisma";
import { TestimonialsMarquee } from "@/components/home/testimonials-marquee";

const fallbackTestimonials: {
  id: string;
  name: string;
  role?: string | null;
  content: string;
  rating: number;
}[] = [
  {
    id: "1",
    name: "Amira Ben Salah",
    role: "Bride",
    content:
      "Houss captured our wedding with an artistic eye that felt like a cinematic film. Every frame tells our story.",
    rating: 5,
  },
  {
    id: "2",
    name: "Karim El Amri",
    role: "Architect",
    content:
      "The architectural portfolio exceeded every expectation. Precision, light, and composition at the highest level.",
    rating: 5,
  },
  {
    id: "3",
    name: "Leila Mansour",
    role: "Fashion Designer",
    content:
      "Working with Houss_BRS elevated our brand campaign. The attention to detail is unmatched in Tunisia.",
    rating: 5,
  },
];

export async function TestimonialsSection() {
  let testimonials = fallbackTestimonials;

  try {
    const dbItems = await prisma.testimonial.findMany({
      where: { featured: true },
      take: 6,
      orderBy: { order: "asc" },
    });
    if (dbItems.length > 0) testimonials = dbItems;
  } catch {
    // fallback
  }

  return <TestimonialsMarquee testimonials={testimonials} />;
}
