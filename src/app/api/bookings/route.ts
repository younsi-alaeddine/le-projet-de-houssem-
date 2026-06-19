import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { bookingSchema } from "@/lib/validations";
import { apiError, apiSuccess, requireAuth } from "@/lib/api-utils";

export async function GET() {
  const { error } = await requireAuth(["ADMIN"]);
  if (error) return error;

  const bookings = await prisma.booking.findMany({
    orderBy: { createdAt: "desc" },
    include: { service: true, user: true },
  });

  return apiSuccess(bookings);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = bookingSchema.safeParse(body);

    if (!parsed.success) {
      return apiError(parsed.error.issues[0]?.message ?? "Invalid input");
    }

    const session = await auth();

    const booking = await prisma.booking.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email,
        phone: parsed.data.phone,
        serviceId: parsed.data.serviceId,
        date: new Date(parsed.data.date),
        location: parsed.data.location,
        message: parsed.data.message,
        userId: session?.user?.id,
      },
    });

    return apiSuccess({ id: booking.id }, 201);
  } catch {
    return apiError("Failed to create booking", 500);
  }
}

export async function PATCH(req: NextRequest) {
  const { error } = await import("@/lib/api-utils").then((m) =>
    m.requireAuth(["ADMIN"])
  );
  if (error) return error;

  const { id, status } = await req.json();
  if (!id || !status) return apiError("Missing id or status");

  const booking = await prisma.booking.update({
    where: { id },
    data: { status },
  });

  return apiSuccess(booking);
}
