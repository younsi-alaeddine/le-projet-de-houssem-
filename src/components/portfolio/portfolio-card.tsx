"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";
import { prefersReducedMotion } from "@/lib/animation-config";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface PortfolioItem {
  id: string;
  title: string;
  slug: string;
  coverImage: string;
  location?: string | null;
  category: { name: string; slug: string };
}

export function PortfolioCard({ item, index }: { item: PortfolioItem; index: number }) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card || prefersReducedMotion()) return;

    gsap.fromTo(
      card,
      { opacity: 0, y: 80 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        delay: (index % 6) * 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: card,
          start: "top 92%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, [index]);

  const handleMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const card = cardRef.current;
    const image = imageRef.current;
    if (!card || !image || prefersReducedMotion()) return;

    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(image, {
      x: x * 20,
      y: y * 20,
      scale: 1.08,
      rotateX: y * -8,
      rotateY: x * 8,
      duration: 0.5,
      ease: "power2.out",
      transformPerspective: 800,
    });
  };

  const handleLeave = () => {
    const image = imageRef.current;
    if (!image) return;
    gsap.to(image, {
      x: 0,
      y: 0,
      scale: 1,
      rotateX: 0,
      rotateY: 0,
      duration: 0.7,
      ease: "power3.out",
    });
  };

  return (
    <Link
      ref={cardRef}
      href={`/portfolio/${item.slug}`}
      className="group mb-6 block break-inside-avoid"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      data-cursor
    >
      <div className="relative overflow-hidden rounded-lg [perspective:800px]">
        <div
          ref={imageRef}
          className="relative will-change-transform"
          style={{ transformStyle: "preserve-3d" }}
        >
          <Image
            src={item.coverImage}
            alt={item.title}
            width={600}
            height={800}
            className="w-full object-cover transition-[filter] duration-500 group-hover:brightness-110"
            sizes="(max-width:768px) 100vw, 33vw"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 transition-opacity duration-500 md:opacity-60 md:group-hover:opacity-90" />
        </div>
        <div className="absolute bottom-0 p-4 sm:p-5 md:translate-y-4 md:opacity-0 md:transition-all md:duration-500 md:group-hover:translate-y-0 md:group-hover:opacity-100">
          <p className="label-caps text-gold">{item.category.name}</p>
          <h3 className="font-heading text-xl font-semibold">{item.title}</h3>
          {item.location && (
            <p className="text-sm text-muted-foreground">{item.location}</p>
          )}
        </div>
      </div>
    </Link>
  );
}

export function PortfolioFilter({
  categories,
  active,
  onChange,
}: {
  categories: { id: string; name: string; slug: string }[];
  active: string;
  onChange: (slug: string) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    gsap.fromTo(
      container.children,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, stagger: 0.05, duration: 0.6, ease: "power2.out" }
    );
  }, []);

  return (
    <div ref={containerRef} className="mb-12 -mx-4 flex gap-3 overflow-x-auto px-4 pb-2 md:mx-0 md:flex-wrap md:overflow-visible md:px-0">
      {["all", ...categories.map((c) => c.slug)].map((slug) => {
        const label = slug === "all" ? "All" : categories.find((c) => c.slug === slug)?.name;
        return (
          <button
            key={slug}
            type="button"
            onClick={() => onChange(slug)}
            className={cn(
              "label-caps shrink-0 rounded px-4 py-2 transition-all duration-500",
              active === slug
                ? "scale-105 bg-gold text-black shadow-lg shadow-gold/20"
                : "border border-white/10 text-muted-foreground hover:border-gold/30 hover:text-foreground"
            )}
            data-cursor
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
