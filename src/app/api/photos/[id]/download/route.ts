import { prisma } from "@/lib/prisma";
import { getDownloadUrl } from "@/lib/cloudinary";
import { apiError, apiSuccess, requireAuth } from "@/lib/api-utils";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function GET(_req: Request, { params }: RouteParams) {
  const { id: photoId } = await params;
  const { error, session } = await requireAuth();
  if (error) return error;

  const photo = await prisma.photo.findUnique({
    where: { id: photoId },
    include: { gallery: { include: { access: true } } },
  });

  if (!photo) return apiError("Photo not found", 404);

  if (!photo.allowDownload) {
    return apiError("Download not permitted for this photo", 403);
  }

  if (session!.user.role !== "ADMIN") {
    const hasAccess =
      photo.gallery?.access.some((a) => a.userId === session!.user.id) ?? false;
    if (!hasAccess) return apiError("Forbidden", 403);
  }

  await prisma.downloadLog.create({
    data: {
      userId: session!.user.id,
      photoId: photo.id,
    },
  });

  return apiSuccess({ url: getDownloadUrl(photo.publicId) });
}
