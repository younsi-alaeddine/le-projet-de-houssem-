import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL ?? "admin@houss-brs.com";
  const adminPassword = process.env.ADMIN_PASSWORD ?? "ChangeMe123!";

  const hashedPassword = await bcrypt.hash(adminPassword, 12);

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      name: "Admin",
      password: hashedPassword,
      role: "ADMIN",
    },
  });

  const categories = [
    { name: "Wedding", slug: "wedding", order: 1 },
    { name: "Portrait", slug: "portrait", order: 2 },
    { name: "Fashion", slug: "fashion", order: 3 },
    { name: "Architecture", slug: "architecture", order: 4 },
    { name: "Drone", slug: "drone", order: 5 },
    { name: "Lifestyle", slug: "lifestyle", order: 6 },
  ];

  for (const cat of categories) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    });
  }

  const services = [
    {
      name: "Essential Session",
      slug: "essential",
      description: "Perfect for portraits and small events.",
      price: 800,
      duration: "2 hours",
      features: ["50 edited photos", "Online gallery", "1 location"],
      order: 1,
    },
    {
      name: "Premium Wedding",
      slug: "premium-wedding",
      description: "Full-day coverage with cinematic storytelling.",
      price: 3500,
      duration: "Full day",
      features: ["500+ edited photos", "Highlight film", "2 photographers", "Private gallery"],
      featured: true,
      order: 2,
    },
    {
      name: "Commercial Campaign",
      slug: "commercial",
      description: "Brand photography for fashion and architecture.",
      price: 5000,
      duration: "Custom",
      features: ["Full production", "Retouching", "Usage rights", "Drone coverage"],
      order: 3,
    },
  ];

  for (const service of services) {
    await prisma.service.upsert({
      where: { slug: service.slug },
      update: {},
      create: service,
    });
  }

  const wedding = await prisma.category.findUnique({ where: { slug: "wedding" } });
  const portrait = await prisma.category.findUnique({ where: { slug: "portrait" } });

  if (wedding && portrait) {
    await prisma.portfolioItem.upsert({
      where: { slug: "the-artisan" },
      update: {},
      create: {
        title: "The Artisan",
        slug: "the-artisan",
        location: "Houmt Souk",
        year: 2023,
        featured: true,
        coverImage: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1200&q=80",
        categoryId: portrait.id,
        description: "Portrait series capturing local artisans in Houmt Souk.",
      },
    });

    await prisma.portfolioItem.upsert({
      where: { slug: "coastal-geometry" },
      update: {},
      create: {
        title: "Coastal Geometry",
        slug: "coastal-geometry",
        location: "Midoun Coast",
        year: 2024,
        featured: true,
        coverImage: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1200&q=80",
        categoryId: wedding.id,
        description: "Cinematic wedding photography on the Djerba coastline.",
      },
    });
  }

  const testimonials = [
    {
      name: "Amira Ben Salah",
      role: "Bride",
      content: "Houss captured our wedding with an artistic eye that felt like a cinematic film.",
      featured: true,
      order: 1,
    },
    {
      name: "Karim El Amri",
      role: "Architect",
      content: "The architectural portfolio exceeded every expectation.",
      featured: true,
      order: 2,
    },
  ];

  for (const t of testimonials) {
    const existing = await prisma.testimonial.findFirst({
      where: { name: t.name },
    });
    if (!existing) {
      await prisma.testimonial.create({ data: t });
    }
  }

  console.log("Seed completed.");
  console.log(`Admin: ${adminEmail} / ${adminPassword}`);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
