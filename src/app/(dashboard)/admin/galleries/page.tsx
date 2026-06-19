import { prisma } from "@/lib/prisma";
import { GalleryDragList } from "@/components/admin/gallery-drag-list";

export default async function AdminGalleriesPage() {
  const galleries = await prisma.privateGallery
    .findMany({
      orderBy: { createdAt: "desc" },
      include: {
        _count: { select: { photos: true, access: true } },
      },
    })
    .catch(() => []);

  return (
    <div>
      <h1 className="font-heading text-3xl font-bold">Private Galleries</h1>
      <p className="mt-2 text-muted-foreground">
        Drag to reorder · Manage client photo deliveries
      </p>

      <div className="mt-8">
        <GalleryDragList galleries={galleries} />
      </div>
    </div>
  );
}
