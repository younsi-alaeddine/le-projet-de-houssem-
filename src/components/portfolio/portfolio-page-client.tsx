"use client";

import { PortfolioGrid } from "@/components/portfolio/portfolio-grid";
import { SplitText } from "@/components/animations/split-text";
import { BlurReveal } from "@/components/animations/blur-reveal";

interface PortfolioItem {
  id: string;
  title: string;
  slug: string;
  coverImage: string;
  location?: string | null;
  category: { name: string; slug: string };
}

interface Category {
  id: string;
  name: string;
  slug: string;
}

export function PortfolioPageClient({
  items,
  categories,
}: {
  items: PortfolioItem[];
  categories: Category[];
}) {
  return (
    <div className="pt-24 pb-16 sm:pt-32 sm:pb-20">
      <div className="container-luxury">
        <BlurReveal className="mb-12 sm:mb-16">
          <p className="label-caps mb-3 text-gold">Collections</p>
          <SplitText as="h1" className="font-heading text-3xl font-bold sm:text-4xl md:text-5xl lg:text-6xl">
            Portfolio
          </SplitText>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            A curated selection of architectural, lifestyle, and editorial work
            from Djerba and beyond.
          </p>
        </BlurReveal>
        <PortfolioGrid items={items} categories={categories} showInfinite />
      </div>
    </div>
  );
}
