import { prisma } from "@/lib/prisma";
import { startOfDay, subDays, format } from "date-fns";

export async function trackPageView(data: {
  path: string;
  referrer?: string;
  userAgent?: string;
  ipAddress?: string;
}) {
  try {
    await prisma.pageView.create({ data });
  } catch {
    // Non-blocking analytics
  }
}

export async function getAnalyticsSummary(days = 30) {
  const since = subDays(startOfDay(new Date()), days);

  const [pageViews, bookings, messages, downloads, recentViews] =
    await Promise.all([
      prisma.pageView.count({ where: { createdAt: { gte: since } } }),
      prisma.booking.count({ where: { createdAt: { gte: since } } }),
      prisma.contactMessage.count({ where: { createdAt: { gte: since } } }),
      prisma.downloadLog.count({ where: { createdAt: { gte: since } } }),
      prisma.pageView.findMany({
        where: { createdAt: { gte: since } },
        select: { path: true, createdAt: true },
        orderBy: { createdAt: "asc" },
      }),
    ]);

  const viewsByDay = recentViews.reduce<Record<string, number>>((acc, view) => {
    const day = format(view.createdAt, "yyyy-MM-dd");
    acc[day] = (acc[day] ?? 0) + 1;
    return acc;
  }, {});

  const topPages = await prisma.pageView.groupBy({
    by: ["path"],
    where: { createdAt: { gte: since } },
    _count: { path: true },
    orderBy: { _count: { path: "desc" } },
    take: 10,
  });

  const bookingStats = await prisma.booking.groupBy({
    by: ["status"],
    _count: { status: true },
  });

  return {
    pageViews,
    bookings,
    messages,
    downloads,
    viewsByDay: Object.entries(viewsByDay).map(([date, count]) => ({
      date,
      count,
    })),
    topPages: topPages.map((p) => ({ path: p.path, views: p._count.path })),
    bookingStats: bookingStats.map((b) => ({
      status: b.status,
      count: b._count.status,
    })),
  };
}
