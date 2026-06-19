import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { Role } from "@prisma/client";

export function apiError(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

export function apiSuccess<T>(data: T, status = 200) {
  return NextResponse.json(data, { status });
}

export async function requireAuth(roles?: Role[]) {
  const session = await auth();

  if (!session?.user) {
    return { error: apiError("Unauthorized", 401), session: null };
  }

  if (roles && !roles.includes(session.user.role)) {
    return { error: apiError("Forbidden", 403), session: null };
  }

  return { error: null, session };
}

export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}
