import Image from "next/image";
import { notFound } from "next/navigation";
import { generatePageMetadata } from "@/components/seo/json-ld";
import { prisma } from "@/lib/prisma";
import { FadeIn } from "@/components/animations/motion";
import { PortfolioGallery } from "@/components/portfolio/portfolio-gallery";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = await prisma.portfolioItem.findUnique({
    where: { slug },
    select: { title: true, description: true, coverImage: true },
  }).catch(() => null);

  if (!item) return generatePageMetadata({ title: "Portfolio Item", path: `/portfolio/${slug}` });

  return generatePageMetadata({
    title: item.title,
    description: item.description ?? undefined,
    path: `/portfolio/${slug}`,
    image: item.coverImage,
  });
}

export default async function PortfolioDetailPage({ params }: Props) {
  const { slug } = await params;

  const item = await prisma.portfolioItem.findUnique({
    where: { slug, published: true },
    include: {
      category: true,
      photos: { orderBy: { order: "asc" }, take: 24 },
      _count: { select: { photos: true } },
    },
  }).catch(() => null);

  if (!item) notFound();

  return (
    <div className="pt-24 pb-16 sm:pt-32 sm:pb-20">
      <div className="container-luxury">
        <FadeIn className="mb-8 sm:mb-12">
          <p className="label-caps text-gold">{item.category.name}</p>
          <h1 className="font-heading mt-2 text-3xl font-bold sm:text-4xl md:text-5xl">{item.title}</h1>
          {item.location && (
            <p className="mt-2 text-muted-foreground">{item.location}{item.year ? `, ${item.year}` : ""}</p>
          )}
          {item.description && (
            <p className="mt-6 max-w-3xl text-muted-foreground">{item.description}</p>
          )}
        </FadeIn>

        <div className="relative mb-12 aspect-[16/9] overflow-hidden rounded-lg">
          <Image
            src={item.coverImage}
            alt={item.title}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
        </div>

        {item._count.photos > 0 && (
          <PortfolioGallery
            slug={item.slug}
            initialPhotos={item.photos}
            totalCount={item._count.photos}
            title={item.title}
          />
        )}
      </div>
    </div>
  );
}
