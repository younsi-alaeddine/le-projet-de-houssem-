import { prisma } from "@/lib/prisma";
import { GlassCard } from "@/components/ui/glass-card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { format } from "date-fns";

export default async function AdminClientsPage() {
  const clients = await prisma.user
    .findMany({
      where: { role: "CLIENT" },
      orderBy: { createdAt: "desc" },
      include: {
        _count: { select: { bookings: true, galleryAccess: true } },
      },
    })
    .catch(() => []);

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold sm:text-3xl">Clients</h1>
      <p className="mt-2 text-muted-foreground">CRM — client management</p>

      <GlassCard className="mt-8 overflow-hidden">
        <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Bookings</TableHead>
              <TableHead>Galleries</TableHead>
              <TableHead>Joined</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {clients.map((c) => (
              <TableRow key={c.id}>
                <TableCell>{c.name ?? "—"}</TableCell>
                <TableCell>{c.email}</TableCell>
                <TableCell>{c._count.bookings}</TableCell>
                <TableCell>{c._count.galleryAccess}</TableCell>
                <TableCell>{format(c.createdAt, "MMM d, yyyy")}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        </div>
      </GlassCard>
    </div>
  );
}
