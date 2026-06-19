import { prisma } from "@/lib/prisma";
import { getAnalyticsSummary } from "@/lib/analytics";
import { AdminStatsCards } from "@/components/admin/admin-stats-cards";
import { GlassCard } from "@/components/ui/glass-card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { format } from "date-fns";

export default async function AdminOverviewPage() {
  let analytics = {
    pageViews: 0,
    bookings: 0,
    messages: 0,
    downloads: 0,
    bookingStats: [] as { status: string; count: number }[],
  };
  let recentBookings: Awaited<ReturnType<typeof prisma.booking.findMany>> = [];
  let recentMessages: Awaited<ReturnType<typeof prisma.contactMessage.findMany>> = [];

  try {
    [analytics, recentBookings, recentMessages] = await Promise.all([
      getAnalyticsSummary(30),
      prisma.booking.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        include: { service: true },
      }),
      prisma.contactMessage.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
      }),
    ]);
  } catch {
    // DB unavailable
  }

  const stats = [
    { label: "Page Views (30d)", value: analytics.pageViews },
    { label: "Bookings (30d)", value: analytics.bookings },
    { label: "Messages (30d)", value: analytics.messages },
    { label: "Downloads (30d)", value: analytics.downloads },
  ];

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold sm:text-3xl">Overview</h1>
      <p className="mt-2 text-muted-foreground">Welcome to Houss_BRS Admin</p>

      <AdminStatsCards stats={stats} />

      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        <div>
          <h2 className="font-heading mb-4 text-xl font-semibold">Recent Bookings</h2>
          <GlassCard className="overflow-hidden">
            <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Client</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentBookings.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={3} className="text-muted-foreground">
                      No bookings yet
                    </TableCell>
                  </TableRow>
                ) : (
                  recentBookings.map((b) => (
                    <TableRow key={b.id}>
                      <TableCell>{b.name}</TableCell>
                      <TableCell>{format(new Date(b.date), "MMM d, yyyy")}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{b.status}</Badge>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
            </div>
          </GlassCard>
        </div>

        <div>
          <h2 className="font-heading mb-4 text-xl font-semibold">Recent Messages</h2>
          <GlassCard className="overflow-hidden">
            <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>From</TableHead>
                  <TableHead>Subject</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentMessages.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={3} className="text-muted-foreground">
                      No messages yet
                    </TableCell>
                  </TableRow>
                ) : (
                  recentMessages.map((m) => (
                    <TableRow key={m.id}>
                      <TableCell>{m.name}</TableCell>
                      <TableCell>{m.subject ?? "—"}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{m.status}</Badge>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
