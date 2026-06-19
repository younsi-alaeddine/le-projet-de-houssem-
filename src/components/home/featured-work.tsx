import { prisma } from "@/lib/prisma";
import { FeaturedWorkGrid } from "@/components/home/featured-work-grid";

const fallbackItems = [
  {
    id: "1",
    title: "The Artisan",
    slug: "the-artisan",
    location: "Houmt Souk, 2023",
    coverImage:
      "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80",
  },
  {
    id: "2",
    title: "Geometric Isolation",
    slug: "geometric-isolation",
    location: "Midoun Coast, 2024",
    coverImage:
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80",
  },
  {
    id: "3",
    title: "Interior Silence",
    slug: "interior-silence",
    location: "Private Villa, 2023",
    coverImage:
      "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800&q=80",
  },
];

export async function FeaturedWork() {
  let items = fallbackItems;

  try {
    const dbItems = await prisma.portfolioItem.findMany({
      where: { featured: true, published: true },
      take: 3,
      orderBy: { order: "asc" },
      select: {
        id: true,
        title: true,
        slug: true,
        location: true,
        coverImage: true,
        year: true,
      },
    });
    if (dbItems.length > 0) {
      items = dbItems.map((i) => ({
        ...i,
        location: i.location ?? `${i.year ?? ""}`,
      }));
    }
  } catch {
    // fallback
  }

  return <FeaturedWorkGrid items={items} />;
}
