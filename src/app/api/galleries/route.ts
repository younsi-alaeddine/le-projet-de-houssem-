import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { gallerySchema } from "@/lib/validations";
import { apiError, apiSuccess, requireAuth, slugify } from "@/lib/api-utils";

export async function GET() {
  const { error, session } = await requireAuth();
  if (error) return error;

  if (session!.user.role === "ADMIN") {
    const galleries = await prisma.privateGallery.findMany({
      include: {
        _count: { select: { photos: true, access: true } },
        access: { include: { user: { select: { id: true, name: true, email: true } } } },
      },
      orderBy: { createdAt: "desc" },
    });
    return apiSuccess(galleries);
  }

  const galleries = await prisma.galleryAccess.findMany({
    where: { userId: session!.user.id },
    include: {
      gallery: {
        include: { _count: { select: { photos: true } } },
      },
    },
  });

  return apiSuccess(galleries);
}

export async function POST(req: NextRequest) {
  const { error } = await requireAuth(["ADMIN"]);
  if (error) return error;

  try {
    const body = await req.json();
    const parsed = gallerySchema.safeParse(body);

    if (!parsed.success) {
      return apiError(parsed.error.issues[0]?.message ?? "Invalid input");
    }

    const slug = slugify(parsed.data.title);

    const gallery = await prisma.privateGallery.create({
      data: {
        title: parsed.data.title,
        slug,
        description: parsed.data.description,
        password: parsed.data.password,
        status: parsed.data.status ?? "DRAFT",
        expiresAt: parsed.data.expiresAt
          ? new Date(parsed.data.expiresAt)
          : undefined,
      },
    });

    if (parsed.data.userIds?.length) {
      await prisma.galleryAccess.createMany({
        data: parsed.data.userIds.map((userId) => ({
          userId,
          galleryId: gallery.id,
        })),
      });
    }

    return apiSuccess(gallery, 201);
  } catch {
    return apiError("Failed to create gallery", 500);
  }
}
