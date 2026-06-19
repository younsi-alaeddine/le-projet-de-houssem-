import { prisma } from "@/lib/prisma";
import { apiError, apiSuccess, requireAuth } from "@/lib/api-utils";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function POST(_req: Request, { params }: RouteParams) {
  const { id: photoId } = await params;
  const { error, session } = await requireAuth();
  if (error) return error;

  const photo = await prisma.photo.findUnique({
    where: { id: photoId },
    include: { gallery: { include: { access: true } } },
  });

  if (!photo) return apiError("Photo not found", 404);

  if (session!.user.role !== "ADMIN") {
    const hasAccess =
      photo.gallery?.access.some((a) => a.userId === session!.user.id) ?? false;
    if (!hasAccess) return apiError("Forbidden", 403);
  }

  const existing = await prisma.favorite.findUnique({
    where: {
      userId_photoId: { userId: session!.user.id, photoId },
    },
  });

  if (existing) {
    await prisma.favorite.delete({ where: { id: existing.id } });
    return apiSuccess({ favorited: false });
  }

  await prisma.favorite.create({
    data: { userId: session!.user.id, photoId },
  });

  return apiSuccess({ favorited: true });
}
