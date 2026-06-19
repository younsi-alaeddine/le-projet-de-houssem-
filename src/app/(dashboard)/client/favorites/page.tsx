import Image from "next/image";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export default async function ClientFavoritesPage() {
  const session = await auth();
  const favorites = await prisma.favorite
    .findMany({
      where: { userId: session!.user!.id },
      include: { photo: true },
      orderBy: { createdAt: "desc" },
    })
    .catch(() => []);

  return (
    <div>
      <h1 className="font-heading text-3xl font-bold">Favorites</h1>
      <p className="mt-2 text-muted-foreground">Your saved photos</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {favorites.map(({ photo }) => (
          <div key={photo.id} className="relative aspect-square overflow-hidden rounded-lg">
            <Image
              src={photo.url}
              alt={photo.title ?? "Favorite photo"}
              fill
              className="object-cover"
              sizes="(max-width:768px) 50vw, 25vw"
            />
          </div>
        ))}
        {favorites.length === 0 && (
          <p className="text-muted-foreground col-span-full">
            No favorites yet. Heart photos in your galleries to save them here.
          </p>
        )}
      </div>
    </div>
  );
}
