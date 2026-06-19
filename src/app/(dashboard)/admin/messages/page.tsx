import { prisma } from "@/lib/prisma";
import { GlassCard } from "@/components/ui/glass-card";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";

export default async function AdminMessagesPage() {
  const messages = await prisma.contactMessage
    .findMany({ orderBy: { createdAt: "desc" } })
    .catch(() => []);

  return (
    <div>
      <h1 className="font-heading text-3xl font-bold">Messages</h1>
      <p className="mt-2 text-muted-foreground">Contact form submissions</p>

      <div className="mt-8 space-y-4">
        {messages.map((m) => (
          <GlassCard key={m.id} className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="font-semibold">{m.name}</h2>
                <p className="text-sm text-muted-foreground">{m.email}</p>
              </div>
              <div className="text-right">
                <Badge variant="outline">{m.status}</Badge>
                <p className="mt-1 text-xs text-muted-foreground">
                  {format(m.createdAt, "MMM d, yyyy")}
                </p>
              </div>
            </div>
            {m.subject && <p className="mt-3 font-medium">{m.subject}</p>}
            <p className="mt-2 text-muted-foreground">{m.message}</p>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
