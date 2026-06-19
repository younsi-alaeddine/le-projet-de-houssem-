import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { contactSchema } from "@/lib/validations";
import { apiError, apiSuccess } from "@/lib/api-utils";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return apiError(parsed.error.issues[0]?.message ?? "Invalid input");
    }

    const message = await prisma.contactMessage.create({
      data: parsed.data,
    });

    return apiSuccess({ id: message.id }, 201);
  } catch {
    return apiError("Failed to send message", 500);
  }
}
