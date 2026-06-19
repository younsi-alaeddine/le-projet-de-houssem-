import fs from "fs/promises";
import path from "path";
import sharp from "sharp";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const PH_DIR = path.join(process.cwd(), "ph");
const OUT_DIR = path.join(process.cwd(), "public/images/portfolio");

const DISPLAY_WIDTH = 1400;
const THUMB_WIDTH = 800;
const WEBP_QUALITY = 78;

const IMAGE_EXT = /\.(jpe?g|png|webp)$/i;

type Collection = {
  sourcePath: string;
  slug: string;
  title: string;
  categorySlug: string;
  description: string;
  location?: string;
  year?: number;
  featured?: boolean;
  order: number;
};

const COLLECTIONS: Collection[] = [
  {
    sourcePath: "wedding dress/Robe Paris",
    slug: "robe-paris",
    title: "Robe Paris",
    categorySlug: "wedding",
    description: "Collection robes de mariée — shooting Paris.",
    location: "Paris",
    year: 2024,
    featured: true,
    order: 1,
  },
  {
    sourcePath: "couple photoshoot",
    slug: "couple-photoshoot",
    title: "Couple Photoshoot",
    categorySlug: "lifestyle",
    description: "Séances couple en lumière naturelle.",
    location: "Djerba",
    featured: true,
    order: 2,
  },
  {
    sourcePath: "family photoshhot",
    slug: "family-photoshoot",
    title: "Family Photoshoot",
    categorySlug: "lifestyle",
    description: "Portraits familiaux et moments authentiques.",
    location: "Djerba",
    featured: true,
    order: 3,
  },
  {
    sourcePath: "fashion",
    slug: "fashion-session",
    title: "Fashion Session",
    categorySlug: "fashion",
    description: "Direction artistique mode et éditorial.",
    featured: true,
    order: 4,
  },
  {
    sourcePath: "portrait",
    slug: "portrait-collection",
    title: "Portrait Collection",
    categorySlug: "portrait",
    description: "Portraits studio et extérieur.",
    order: 5,
  },
  {
    sourcePath: "Peter",
    slug: "peter-portrait",
    title: "Portrait — Peter",
    categorySlug: "portrait",
    description: "Séance portrait personnalisée.",
    order: 6,
  },
  {
    sourcePath: "studio",
    slug: "studio-session",
    title: "Studio Session",
    categorySlug: "portrait",
    description: "Photographie studio lumière contrôlée.",
    order: 7,
  },
  {
    sourcePath: "events",
    slug: "events",
    title: "Events",
    categorySlug: "wedding",
    description: "Couverture événements et célébrations.",
    order: 8,
  },
  {
    sourcePath: "immobilier",
    slug: "real-estate",
    title: "Immobilier",
    categorySlug: "architecture",
    description: "Photographie immobilière et architecture.",
    order: 9,
  },
];

function slugifyFile(name: string) {
  return name
    .replace(IMAGE_EXT, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

async function listImages(dir: string): Promise<string[]> {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files: string[] = [];

  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await listImages(full)));
    } else if (IMAGE_EXT.test(entry.name)) {
      files.push(full);
    }
  }

  return files.sort();
}

async function optimizeImage(input: string, output: string, width: number) {
  await fs.mkdir(path.dirname(output), { recursive: true });
  await sharp(input)
    .rotate()
    .resize(width, undefined, { withoutEnlargement: true })
    .webp({ quality: WEBP_QUALITY, effort: 4 })
    .toFile(output);
}

async function importCollection(collection: Collection) {
  const sourceDir = path.join(PH_DIR, collection.sourcePath);
  let images: string[];

  try {
    images = await listImages(sourceDir);
  } catch {
    console.warn(`  ⚠ Skipping missing folder: ${collection.sourcePath}`);
    return;
  }

  if (images.length === 0) {
    console.warn(`  ⚠ No images in: ${collection.sourcePath}`);
    return;
  }

  const category = await prisma.category.upsert({
    where: { slug: collection.categorySlug },
    update: {},
    create: {
      name: collection.categorySlug.charAt(0).toUpperCase() + collection.categorySlug.slice(1),
      slug: collection.categorySlug,
      order: 99,
    },
  });

  const outSlugDir = path.join(OUT_DIR, collection.slug);
  await fs.mkdir(outSlugDir, { recursive: true });

  const existing = await prisma.portfolioItem.findUnique({
    where: { slug: collection.slug },
    include: { _count: { select: { photos: true } } },
  });

  if (existing && existing._count.photos === images.length) {
    console.log(`  ✓ ${collection.title}: already imported (${images.length} photos)`);
    return;
  }

  if (existing) {
    await prisma.photo.deleteMany({ where: { portfolioId: existing.id } });
  }

  let coverUrl = "";
  const photoData: {
    title: string;
    url: string;
    cloudinaryId: string;
    publicId: string;
    width: number;
    height: number;
    order: number;
  }[] = [];

  console.log(`  → ${images.length} images`);

  for (let i = 0; i < images.length; i++) {
    const input = images[i];
    const baseName = slugifyFile(path.basename(input));
    const fileName = `${baseName}.webp`;
    const output = path.join(outSlugDir, fileName);
    const publicUrl = `/images/portfolio/${collection.slug}/${fileName}`;

    try {
      if (!(await fileExists(output))) {
        await optimizeImage(input, output, DISPLAY_WIDTH);
      }

      const meta = await sharp(output).metadata();
      const width = meta.width ?? DISPLAY_WIDTH;
      const height = meta.height ?? Math.round(DISPLAY_WIDTH * 0.75);

      if (!coverUrl) {
        const coverPath = path.join(outSlugDir, "cover.webp");
        if (!(await fileExists(coverPath))) {
          await optimizeImage(input, coverPath, THUMB_WIDTH);
        }
        coverUrl = `/images/portfolio/${collection.slug}/cover.webp`;
      }

      photoData.push({
        title: path.basename(input, path.extname(input)),
        url: publicUrl,
        cloudinaryId: `local/${collection.slug}/${fileName}`,
        publicId: `local/${collection.slug}/${fileName}`,
        width,
        height,
        order: i,
      });

      if ((i + 1) % 25 === 0 || i === images.length - 1) {
        process.stdout.write(`\r  → processed ${i + 1}/${images.length}`);
      }
    } catch (err) {
      console.error(`\n  ✗ Failed: ${input}`, err);
    }
  }

  console.log("");

  const portfolio = await prisma.portfolioItem.upsert({
    where: { slug: collection.slug },
    update: {
      title: collection.title,
      description: collection.description,
      location: collection.location,
      year: collection.year,
      featured: collection.featured ?? false,
      order: collection.order,
      coverImage: coverUrl,
      categoryId: category.id,
      published: true,
    },
    create: {
      title: collection.title,
      slug: collection.slug,
      description: collection.description,
      location: collection.location,
      year: collection.year,
      featured: collection.featured ?? false,
      order: collection.order,
      coverImage: coverUrl,
      categoryId: category.id,
      published: true,
    },
  });

  await prisma.photo.createMany({
    data: photoData.map((p) => ({ ...p, portfolioId: portfolio.id })),
  });

  console.log(`  ✓ ${collection.title}: ${photoData.length} photos`);
}

async function fileExists(file: string) {
  try {
    await fs.access(file);
    return true;
  } catch {
    return false;
  }
}

async function main() {
  console.log("Importing photos from ph/ …\n");

  await prisma.portfolioItem.deleteMany({
    where: { slug: { in: ["the-artisan", "coastal-geometry"] } },
  });

  for (const collection of COLLECTIONS) {
    console.log(`\n[${collection.slug}]`);
    await importCollection(collection);
  }

  const total = await prisma.photo.count({ where: { portfolioId: { not: null } } });
  const items = await prisma.portfolioItem.count();
  console.log(`\nDone — ${items} collections, ${total} photos in database.`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
