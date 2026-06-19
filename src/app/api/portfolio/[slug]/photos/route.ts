import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { apiError, apiSuccess } from "@/lib/api-utils";

interface RouteParams {
  params: Promise<{ slug: string }>;
}

export async function GET(req: NextRequest, { params }: RouteParams) {
  const { slug } = await params;
  const skip = Math.max(0, Number(req.nextUrl.searchParams.get("skip") ?? 0));
  const take = Math.min(
    Math.max(1, Number(req.nextUrl.searchParams.get("take") ?? 24)),
    48
  );

  const item = await prisma.portfolioItem.findUnique({
    where: { slug, published: true },
    select: { id: true },
  });

  if (!item) {
    return apiError("Portfolio item not found", 404);
  }

  const [photos, total] = await Promise.all([
    prisma.photo.findMany({
      where: { portfolioId: item.id },
      orderBy: { order: "asc" },
      skip,
      take,
      select: {
        id: true,
        url: true,
        title: true,
        width: true,
        height: true,
      },
    }),
    prisma.photo.count({ where: { portfolioId: item.id } }),
  ]);

  return apiSuccess({ photos, total });
}
