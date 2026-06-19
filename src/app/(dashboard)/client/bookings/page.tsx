import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { GlassCard } from "@/components/ui/glass-card";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";

export default async function ClientBookingsPage() {
  const session = await auth();
  const bookings = await prisma.booking
    .findMany({
      where: { userId: session!.user!.id },
      orderBy: { date: "desc" },
      include: { service: true },
    })
    .catch(() => []);

  return (
    <div>
      <h1 className="font-heading text-3xl font-bold">My Bookings</h1>
      <p className="mt-2 text-muted-foreground">Session history and status</p>

      <div className="mt-8 space-y-4">
        {bookings.map((b) => (
          <GlassCard key={b.id} className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="font-heading text-lg font-semibold">
                  {b.service?.name ?? "Photography Session"}
                </h2>
                <p className="mt-1 text-muted-foreground">
                  {format(new Date(b.date), "EEEE, MMMM d, yyyy")}
                </p>
                {b.location && (
                  <p className="mt-1 text-sm text-muted-foreground">{b.location}</p>
                )}
              </div>
              <Badge variant="outline">{b.status}</Badge>
            </div>
            {b.message && (
              <p className="mt-4 text-sm text-muted-foreground border-t border-white/10 pt-4">
                {b.message}
              </p>
            )}
          </GlassCard>
        ))}
        {bookings.length === 0 && (
          <p className="text-muted-foreground">No bookings found.</p>
        )}
      </div>
    </div>
  );
}
