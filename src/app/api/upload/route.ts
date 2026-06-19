import { NextRequest } from "next/server";
import { uploadImage } from "@/lib/cloudinary";
import { apiError, apiSuccess, requireAuth } from "@/lib/api-utils";

export async function POST(req: NextRequest) {
  const { error } = await requireAuth(["ADMIN"]);
  if (error) return error;

  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const folder = (formData.get("folder") as string) ?? "houss-brs";

    if (!file) return apiError("No file provided");

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const base64 = `data:${file.type};base64,${buffer.toString("base64")}`;

    const result = await uploadImage(base64, folder);
    return apiSuccess(result, 201);
  } catch {
    return apiError("Upload failed", 500);
  }
}
