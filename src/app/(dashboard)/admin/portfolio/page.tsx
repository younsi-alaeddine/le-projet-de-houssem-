import { prisma } from "@/lib/prisma";
import { GlassCard } from "@/components/ui/glass-card";
import { Badge } from "@/components/ui/badge";

export default async function AdminPortfolioPage() {
  const items = await prisma.portfolioItem
    .findMany({
      orderBy: { order: "asc" },
      include: { category: true },
    })
    .catch(() => []);

  return (
    <div>
      <h1 className="font-heading text-3xl font-bold">Portfolio</h1>
      <p className="mt-2 text-muted-foreground">Manage public portfolio items</p>

      <div className="mt-8 space-y-4">
        {items.map((item) => (
          <GlassCard key={item.id} className="flex items-center justify-between p-4">
            <div>
              <h2 className="font-semibold">{item.title}</h2>
              <p className="text-sm text-muted-foreground">{item.category.name}</p>
            </div>
            <div className="flex gap-2">
              {item.featured && <Badge className="bg-gold text-black">Featured</Badge>}
              <Badge variant="outline">{item.published ? "Published" : "Draft"}</Badge>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
