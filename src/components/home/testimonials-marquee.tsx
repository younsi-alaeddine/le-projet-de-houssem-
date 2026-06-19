"use client";

import { Marquee } from "@/components/animations/marquee";
import { BlurReveal } from "@/components/animations/blur-reveal";
import { GlassCard } from "@/components/ui/glass-card";

interface Testimonial {
  id: string;
  name: string;
  role?: string | null;
  content: string;
  rating: number;
}

export function TestimonialsMarquee({ testimonials }: { testimonials: Testimonial[] }) {
  const doubled = [...testimonials, ...testimonials];

  return (
    <section className="section-stack overflow-hidden bg-surface-container-lowest">
      <div className="container-luxury mb-16">
        <BlurReveal className="text-center">
          <p className="label-caps mb-3 text-gold">Testimonials</p>
          <h2 className="font-heading text-4xl font-semibold md:text-5xl">
            Client Stories
          </h2>
        </BlurReveal>
      </div>

      <Marquee speed={50} className="py-4">
        {doubled.map((t, i) => (
          <GlassCard
            key={`${t.id}-${i}`}
            className="w-[min(100vw-3rem,22rem)] shrink-0 p-6 sm:w-[min(100vw-4rem,24rem)] sm:p-8"
            hover
          >
            <div className="mb-4 flex gap-1">
              {Array.from({ length: t.rating }).map((_, j) => (
                <span key={j} className="text-gold">
                  ★
                </span>
              ))}
            </div>
            <p className="text-muted-foreground">&ldquo;{t.content}&rdquo;</p>
            <div className="mt-6 border-t border-white/10 pt-6">
              <p className="font-semibold">{t.name}</p>
              {t.role && <p className="label-caps text-muted-foreground">{t.role}</p>}
            </div>
          </GlassCard>
        ))}
      </Marquee>

      <Marquee speed={55} reverse className="mt-6 py-4">
        {doubled.map((t, i) => (
          <div
            key={`rev-${t.id}-${i}`}
            className="w-[min(100vw-3rem,18rem)] shrink-0 rounded-lg border border-white/5 bg-surface-container/50 px-5 py-4 sm:w-[min(100vw-4rem,20rem)] sm:px-6"
          >
            <p className="font-heading text-lg italic text-foreground/80">
              &ldquo;{t.content.slice(0, 80)}...&rdquo;
            </p>
            <p className="label-caps mt-3 text-gold">— {t.name}</p>
          </div>
        ))}
      </Marquee>
    </section>
  );
}
