import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { portfolioSchema } from "@/lib/validations";
import { apiError, apiSuccess, requireAuth, slugify } from "@/lib/api-utils";

export async function GET() {
  const items = await prisma.portfolioItem.findMany({
    where: { published: true },
    include: { category: true },
    orderBy: { order: "asc" },
  });
  return apiSuccess(items);
}

export async function POST(req: NextRequest) {
  const { error } = await requireAuth(["ADMIN"]);
  if (error) return error;

  const body = await req.json();
  const parsed = portfolioSchema.safeParse(body);

  if (!parsed.success) {
    return apiError(parsed.error.issues[0]?.message ?? "Invalid input");
  }

  const item = await prisma.portfolioItem.create({
    data: {
      ...parsed.data,
      slug: slugify(parsed.data.title),
    },
  });

  return apiSuccess(item, 201);
}
