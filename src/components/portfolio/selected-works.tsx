"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BlurReveal } from "@/components/animations/blur-reveal";
import { FadeUp } from "@/components/animations/fade-up";
import { cn } from "@/lib/utils";

interface PortfolioItem {
  id: string;
  title: string;
  slug: string;
  coverImage: string;
  location?: string | null;
  category: { name: string; slug: string };
}

export function SelectedWorks({ items }: { items: PortfolioItem[] }) {
  if (items.length === 0) return null;

  return (
    <section className="relative mt-28 md:mt-32">
      <div className="container-luxury mb-12 md:mb-16">
        <BlurReveal>
          <p className="label-caps text-gold">Selected Works</p>
          <h2 className="font-heading mt-2 text-3xl font-bold sm:text-4xl md:text-5xl">
            Cinematic Highlights
          </h2>
          <p className="mt-3 max-w-lg text-muted-foreground">
            Faites défiler pour découvrir nos collections signature, une par une.
          </p>
        </BlurReveal>
      </div>

      <div className="flex flex-col gap-10 md:gap-16">
        {items.map((item, i) => (
          <FadeUp key={item.id} delay={0.05}>
            <div
              className={cn(
                "container-luxury",
                i % 2 === 1 && "md:pr-0 md:pl-[12%]"
              )}
            >
              <Link
                href={`/portfolio/${item.slug}`}
                data-cursor
                className="group relative block overflow-hidden rounded-2xl border border-border/60 bg-surface-container shadow-lg transition-[border-color,box-shadow] duration-500 hover:border-gold/50 hover:shadow-[0_0_40px_rgba(212,175,55,0.1)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden md:aspect-[21/9]">
                  <Image
                    src={item.coverImage}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    sizes="(max-width: 768px) 100vw, 90vw"
                    priority={i < 2}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                </div>

                <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-6 md:p-10">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
                    <div>
                      <p className="label-caps text-gold">{item.category.name}</p>
                      <h3 className="font-heading mt-1 text-xl font-semibold text-white sm:text-2xl md:text-4xl">
                        {item.title}
                      </h3>
                      {item.location && (
                        <p className="mt-1 text-sm text-white/70 md:text-base">
                          {item.location}
                        </p>
                      )}
                    </div>

                    <div className="flex shrink-0 flex-row items-center justify-between gap-3 sm:flex-col sm:items-end">
                      <span className="font-heading text-3xl font-bold text-white/15 sm:text-4xl md:text-5xl">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="flex items-center gap-2 text-sm font-medium text-gold md:opacity-0 md:transition-opacity md:duration-500 md:group-hover:opacity-100">
                        View collection
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}
