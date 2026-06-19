import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { GlassCard } from "@/components/ui/glass-card";
import { Badge } from "@/components/ui/badge";
import { CinematicButton } from "@/components/ui/cinematic-button";
import { format } from "date-fns";

export default async function ClientDashboardPage() {
  const session = await auth();
  const userId = session!.user!.id;

  const [galleries, bookings, favorites] = await Promise.all([
    prisma.galleryAccess
      .findMany({
        where: { userId },
        include: {
          gallery: { include: { _count: { select: { photos: true } } } },
        },
      })
      .catch(() => []),
    prisma.booking
      .findMany({
        where: { userId },
        orderBy: { date: "desc" },
        take: 3,
        include: { service: true },
      })
      .catch(() => []),
    prisma.favorite.count({ where: { userId } }).catch(() => 0),
  ]);

  return (
    <div>
      <h1 className="font-heading text-3xl font-bold">
        Welcome, {session?.user?.name ?? "Client"}
      </h1>
      <p className="mt-2 text-muted-foreground">Your private photography portal</p>

      <div className="mt-8 grid gap-6 sm:grid-cols-3">
        <GlassCard className="p-6">
          <p className="label-caps text-muted-foreground">Galleries</p>
          <p className="mt-2 font-heading text-4xl font-bold text-gold">{galleries.length}</p>
        </GlassCard>
        <GlassCard className="p-6">
          <p className="label-caps text-muted-foreground">Bookings</p>
          <p className="mt-2 font-heading text-4xl font-bold text-gold">{bookings.length}</p>
        </GlassCard>
        <GlassCard className="p-6">
          <p className="label-caps text-muted-foreground">Favorites</p>
          <p className="mt-2 font-heading text-4xl font-bold text-gold">{favorites}</p>
        </GlassCard>
      </div>

      <div className="mt-12">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-heading text-xl font-semibold">Your Galleries</h2>
          <CinematicButton asChild variant="ghost" size="sm">
            <Link href="/client/galleries">View All</Link>
          </CinematicButton>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {galleries.map(({ gallery }) => (
            <Link key={gallery.id} href={`/client/galleries/${gallery.id}`}>
              <GlassCard className="p-6" hover>
                <h3 className="font-heading text-lg font-semibold">{gallery.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {gallery._count.photos} photos
                </p>
              </GlassCard>
            </Link>
          ))}
          {galleries.length === 0 && (
            <p className="text-muted-foreground">No galleries assigned yet.</p>
          )}
        </div>
      </div>

      {bookings.length > 0 && (
        <div className="mt-12">
          <h2 className="font-heading mb-4 text-xl font-semibold">Upcoming Sessions</h2>
          <div className="space-y-3">
            {bookings.map((b) => (
              <GlassCard key={b.id} className="flex items-center justify-between p-4">
                <div>
                  <p className="font-medium">{b.service?.name ?? "Session"}</p>
                  <p className="text-sm text-muted-foreground">
                    {format(new Date(b.date), "EEEE, MMMM d, yyyy")}
                  </p>
                </div>
                <Badge variant="outline">{b.status}</Badge>
              </GlassCard>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
