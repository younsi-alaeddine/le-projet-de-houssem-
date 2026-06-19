import { NextRequest } from "next/server";
import { trackPageView } from "@/lib/analytics";
import { apiSuccess } from "@/lib/api-utils";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const ip = req.headers.get("x-forwarded-for") ?? req.headers.get("x-real-ip");

  await trackPageView({
    path: body.path ?? "/",
    referrer: body.referrer,
    userAgent: req.headers.get("user-agent") ?? undefined,
    ipAddress: ip ?? undefined,
  });

  return apiSuccess({ tracked: true });
}
