import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { apiError, apiSuccess, requireAuth } from "@/lib/api-utils";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function POST(req: NextRequest, { params }: RouteParams) {
  const { id: galleryId } = await params;
  const { error } = await requireAuth(["ADMIN"]);
  if (error) return error;

  const { url, publicId, cloudinaryId, title, allowDownload } = await req.json();

  if (!url || !publicId) {
    return apiError("Missing photo data");
  }

  const photo = await prisma.photo.create({
    data: {
      url,
      publicId,
      cloudinaryId: cloudinaryId ?? publicId,
      title,
      allowDownload: allowDownload ?? false,
      galleryId,
    },
  });

  return apiSuccess(photo, 201);
}
