"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BlurReveal } from "@/components/animations/blur-reveal";
import { SplitText } from "@/components/animations/split-text";
import { MagneticButton } from "@/components/animations/magnetic-button";
import { FadeUp } from "@/components/animations/fade-up";
import { CinematicButton } from "@/components/ui/cinematic-button";

interface Item {
  id: string;
  title: string;
  slug: string;
  location: string;
  coverImage: string;
}

export function FeaturedWorkGrid({ items }: { items: Item[] }) {
  return (
    <section className="section-stack">
      <div className="container-luxury">
        <BlurReveal className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="label-caps mb-3 text-gold">Portfolio</p>
            <SplitText as="h2" className="font-heading text-4xl font-semibold md:text-5xl">
              Featured Work
            </SplitText>
          </div>
          <MagneticButton>
            <CinematicButton asChild variant="ghost">
              <Link href="/portfolio">
                Explore Archive
                <ArrowRight className="h-4 w-4" />
              </Link>
            </CinematicButton>
          </MagneticButton>
        </BlurReveal>

        <div className="grid gap-8 md:grid-cols-3">
          {items.map((item, i) => (
            <FadeUp key={item.id} delay={i * 0.1}>
              <Link href={`/portfolio/${item.slug}`} className="group block" data-cursor>
                <div className="photo-hover relative aspect-[2/3] overflow-hidden rounded-lg">
                  <Image
                    src={item.coverImage}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width:768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
                  <div className="absolute bottom-0 p-6">
                    <h3 className="font-heading text-2xl font-semibold">{item.title}</h3>
                    <p className="label-caps mt-1 text-muted-foreground">{item.location}</p>
                  </div>
                </div>
              </Link>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
