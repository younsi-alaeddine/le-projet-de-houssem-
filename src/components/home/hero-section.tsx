"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "@/components/animations/split-text";
import { MagneticButton } from "@/components/animations/magnetic-button";
import { HeroParticlesLazy } from "@/components/animations/hero-particles-lazy";
import { CinematicButton } from "@/components/ui/cinematic-button";
import { cn } from "@/lib/utils";
import { prefersReducedMotion } from "@/lib/animation-config";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const HERO_VIDEO = "/videos/hero.mp4";
const HERO_POSTER = "/images/portfolio/robe-paris/cover.webp";

const portraitVideoClass =
  "absolute left-1/2 top-1/2 h-[100vw] w-[100dvh] max-h-none max-w-none -translate-x-1/2 -translate-y-1/2 -rotate-90 object-cover";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const media = mediaRef.current;
    const content = contentRef.current;
    if (!section || !media || !content || prefersReducedMotion()) return;

    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
    tl.fromTo(
      ".hero-label",
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, delay: 0.8 }
    );

    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      gsap.to(media, {
        scale: 1.15,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(content, {
        y: -120,
        opacity: 0.3,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "center top",
          scrub: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100dvh] items-end overflow-hidden"
    >
      <div ref={mediaRef} className="absolute inset-0 origin-center overflow-hidden bg-background will-change-transform">
        <video
          aria-hidden
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className={cn(portraitVideoClass, "scale-110 opacity-25 blur-3xl")}
        >
          <source src={HERO_VIDEO} type="video/mp4" />
        </video>

        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={HERO_POSTER}
          className={portraitVideoClass}
        >
          <source src={HERO_VIDEO} type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-background/10" />
        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.45)_100%)]" />
      </div>

      <HeroParticlesLazy />

      <div className="pointer-events-none absolute inset-0 z-[1] hidden md:block">
        <div className="hero-float absolute left-[10%] top-[20%] h-32 w-32 rounded-full border border-gold/10 blur-sm" />
        <div className="hero-float absolute right-[15%] top-[35%] h-20 w-20 rounded-full border border-white/5" />
      </div>

      <div ref={contentRef} className="container-luxury relative z-10 pb-16 pt-28 sm:pb-24 sm:pt-32">
        <div className="max-w-4xl space-y-4 sm:space-y-6">
          <p className="hero-label label-caps text-gold">Djerba, Tunisia</p>
          <SplitText
            as="h1"
            trigger={false}
            delay={1}
            className="font-heading text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl md:text-7xl lg:text-8xl"
          >
            Houss_BRS
          </SplitText>
          <p className="hero-label max-w-xl text-base text-muted-foreground sm:text-lg md:text-xl">
            Capturing the Soul of Djerba — cinematic luxury photography for
            discerning clients.
          </p>
          <div className="hero-label flex flex-wrap gap-3 pt-2 sm:gap-4 sm:pt-4">
            <MagneticButton>
              <CinematicButton asChild size="lg">
                <Link href="/portfolio">
                  View Collections
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </CinematicButton>
            </MagneticButton>
            <MagneticButton strength={0.25}>
              <CinematicButton asChild variant="ghost" size="lg">
                <Link href="/booking">Book a Session</Link>
              </CinematicButton>
            </MagneticButton>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 sm:bottom-8 sm:block">
        <div className="flex flex-col items-center gap-2">
          <span className="label-caps text-[10px] text-muted-foreground">Scroll</span>
          <div className="h-12 w-px animate-pulse bg-gradient-to-b from-gold to-transparent" />
        </div>
      </div>
    </section>
  );
}
