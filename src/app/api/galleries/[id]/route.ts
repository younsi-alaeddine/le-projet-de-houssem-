import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { apiError, apiSuccess, requireAuth } from "@/lib/api-utils";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function GET(_req: NextRequest, { params }: RouteParams) {
  const { id } = await params;
  const { error, session } = await requireAuth();
  if (error) return error;

  if (session!.user.role === "ADMIN") {
    const gallery = await prisma.privateGallery.findUnique({
      where: { id },
      include: {
        photos: { orderBy: { order: "asc" } },
        access: { include: { user: { select: { id: true, name: true, email: true } } } },
      },
    });
    if (!gallery) return apiError("Gallery not found", 404);
    return apiSuccess(gallery);
  }

  const access = await prisma.galleryAccess.findUnique({
    where: {
      userId_galleryId: { userId: session!.user.id, galleryId: id },
    },
    include: {
      gallery: { include: { photos: { orderBy: { order: "asc" } } } },
    },
  });

  if (!access) return apiError("Gallery not found", 404);
  return apiSuccess(access.gallery);
}

export async function PATCH(req: NextRequest, { params }: RouteParams) {
  const { id } = await params;
  const { error } = await requireAuth(["ADMIN"]);
  if (error) return error;

  const body = await req.json();
  const gallery = await prisma.privateGallery.update({
    where: { id },
    data: body,
  });

  return apiSuccess(gallery);
}

export async function DELETE(_req: NextRequest, { params }: RouteParams) {
  const { id } = await params;
  const { error } = await requireAuth(["ADMIN"]);
  if (error) return error;

  await prisma.privateGallery.delete({ where: { id } });
  return apiSuccess({ deleted: true });
}
