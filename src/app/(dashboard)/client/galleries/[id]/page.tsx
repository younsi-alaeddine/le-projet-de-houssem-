import { notFound } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { PhotoGrid } from "@/components/gallery/photo-grid";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function ClientGalleryDetailPage({ params }: Props) {
  const { id } = await params;
  const session = await auth();

  const access = await prisma.galleryAccess.findUnique({
    where: {
      userId_galleryId: {
        userId: session!.user!.id,
        galleryId: id,
      },
    },
    include: {
      gallery: {
        include: {
          photos: { orderBy: { order: "asc" } },
        },
      },
    },
  }).catch(() => null);

  if (!access || access.gallery.status !== "ACTIVE") notFound();

  const favoriteIds = await prisma.favorite
    .findMany({
      where: {
        userId: session!.user!.id,
        photoId: { in: access.gallery.photos.map((p) => p.id) },
      },
      select: { photoId: true },
    })
    .catch(() => []);

  const favoriteSet = new Set(favoriteIds.map((f) => f.photoId));

  const photos = access.gallery.photos.map((p) => ({
    ...p,
    isFavorite: favoriteSet.has(p.id),
  }));

  return (
    <div>
      <h1 className="font-heading text-3xl font-bold">{access.gallery.title}</h1>
      {access.gallery.description && (
        <p className="mt-2 text-muted-foreground">{access.gallery.description}</p>
      )}

      <div className="mt-8">
        <PhotoGrid photos={photos} canDownload />
      </div>
    </div>
  );
}
