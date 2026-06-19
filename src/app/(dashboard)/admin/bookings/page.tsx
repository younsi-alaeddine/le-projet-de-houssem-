import { prisma } from "@/lib/prisma";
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

export default async function AdminBookingsPage() {
  const bookings = await prisma.booking
    .findMany({
      orderBy: { createdAt: "desc" },
      include: { service: true, user: true },
    })
    .catch(() => []);

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold sm:text-3xl">Bookings</h1>
      <p className="mt-2 text-muted-foreground">Manage all session requests</p>

      <GlassCard className="mt-8 overflow-hidden">
        <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Client</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Service</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {bookings.map((b) => (
              <TableRow key={b.id}>
                <TableCell>{b.name}</TableCell>
                <TableCell>{b.email}</TableCell>
                <TableCell>{b.service?.name ?? "—"}</TableCell>
                <TableCell>{format(new Date(b.date), "MMM d, yyyy")}</TableCell>
                <TableCell>
                  <Badge variant="outline">{b.status}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        </div>
      </GlassCard>
    </div>
  );
}
