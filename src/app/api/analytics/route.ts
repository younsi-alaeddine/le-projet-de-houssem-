import { getAnalyticsSummary } from "@/lib/analytics";
import { apiSuccess, requireAuth } from "@/lib/api-utils";

export async function GET() {
  const { error } = await requireAuth(["ADMIN"]);
  if (error) return error;

  const data = await getAnalyticsSummary(30);
  return apiSuccess(data);
}
