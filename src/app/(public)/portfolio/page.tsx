import { prisma } from "@/lib/prisma";
import { generatePageMetadata } from "@/components/seo/json-ld";
import { PortfolioPageClient } from "@/components/portfolio/portfolio-page-client";

export const metadata = generatePageMetadata({
  title: "Portfolio",
  description: "Explore our curated collections of luxury photography.",
  path: "/portfolio",
});

const fallbackItems: {
  id: string;
  title: string;
  slug: string;
  coverImage: string;
  location?: string | null;
  category: { name: string; slug: string };
}[] = [
  {
    id: "1",
    title: "The Artisan",
    slug: "the-artisan",
    coverImage: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80",
    location: "Houmt Souk",
    category: { name: "Portrait", slug: "portrait" },
  },
  {
    id: "2",
    title: "Coastal Geometry",
    slug: "coastal-geometry",
    coverImage: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80",
    location: "Midoun",
    category: { name: "Wedding", slug: "wedding" },
  },
  {
    id: "3",
    title: "Desert Lines",
    slug: "desert-lines",
    coverImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
    location: "Djerba",
    category: { name: "Drone", slug: "drone" },
  },
  {
    id: "4",
    title: "Villa Interior",
    slug: "villa-interior",
    coverImage: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800&q=80",
    location: "Private Villa",
    category: { name: "Architecture", slug: "architecture" },
  },
];

const fallbackCategories = [
  { id: "1", name: "Wedding", slug: "wedding" },
  { id: "2", name: "Portrait", slug: "portrait" },
  { id: "3", name: "Fashion", slug: "fashion" },
  { id: "4", name: "Architecture", slug: "architecture" },
  { id: "5", name: "Drone", slug: "drone" },
];

export default async function PortfolioPage() {
  let items = fallbackItems;
  let categories = fallbackCategories;

  try {
    const [dbItems, dbCategories] = await Promise.all([
      prisma.portfolioItem.findMany({
        where: { published: true },
        include: { category: true },
        orderBy: { order: "asc" },
      }),
      prisma.category.findMany({ orderBy: { order: "asc" } }),
    ]);
    if (dbItems.length) {
      items = dbItems.map((i) => ({
        id: i.id,
        title: i.title,
        slug: i.slug,
        coverImage: i.coverImage,
        location: i.location,
        category: { name: i.category.name, slug: i.category.slug },
      }));
    }
    if (dbCategories.length) categories = dbCategories;
  } catch {
    // fallback
  }

  return <PortfolioPageClient items={items} categories={categories} />;
}
