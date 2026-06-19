import Link from "next/link";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { GlassCard } from "@/components/ui/glass-card";

export default async function ClientGalleriesPage() {
  const session = await auth();
  const galleries = await prisma.galleryAccess
    .findMany({
      where: { userId: session!.user!.id },
      include: {
        gallery: { include: { _count: { select: { photos: true } } } },
      },
    })
    .catch(() => []);

  return (
    <div>
      <h1 className="font-heading text-3xl font-bold">My Galleries</h1>
      <p className="mt-2 text-muted-foreground">Private photo collections</p>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {galleries.map(({ gallery }) => (
          <Link key={gallery.id} href={`/client/galleries/${gallery.id}`}>
            <GlassCard className="p-6" hover>
              <h2 className="font-heading text-xl font-semibold">{gallery.title}</h2>
              {gallery.description && (
                <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                  {gallery.description}
                </p>
              )}
              <p className="label-caps mt-4 text-gold">
                {gallery._count.photos} photos
              </p>
            </GlassCard>
          </Link>
        ))}
        {galleries.length === 0 && (
          <p className="text-muted-foreground col-span-full">
            No private galleries have been shared with you yet.
          </p>
        )}
      </div>
    </div>
  );
}
