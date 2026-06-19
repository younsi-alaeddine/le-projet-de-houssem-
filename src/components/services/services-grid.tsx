"use client";

import { useRef } from "react";
import Link from "next/link";
import { useSpring, animated, to } from "@react-spring/web";
import { Camera, Sparkles, Building2, Check } from "lucide-react";
import { FadeUp } from "@/components/animations/fade-up";
import { MagneticButton } from "@/components/animations/magnetic-button";
import { CinematicButton } from "@/components/ui/cinematic-button";
import { cn } from "@/lib/utils";
import { prefersReducedMotion } from "@/lib/animation-config";

const icons = [Camera, Sparkles, Building2];

interface Service {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  duration?: string | null;
  features: string[];
  featured: boolean;
}

function ServiceCard3D({ service, index }: { service: Service; index: number }) {
  const ref = useRef<HTMLDivElement>(null);

  const [spring, api] = useSpring(() => ({
    rotateX: 0,
    rotateY: 0,
    scale: 1,
    config: { tension: 200, friction: 20 },
  }));

  const handleMove = (e: React.MouseEvent) => {
    if (!ref.current || prefersReducedMotion()) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    api.start({ rotateX: y * -12, rotateY: x * 12, scale: 1.02 });
  };

  const handleLeave = () => api.start({ rotateX: 0, rotateY: 0, scale: 1 });

  const Icon = icons[index % icons.length];

  return (
    <FadeUp delay={index * 0.1}>
      <animated.div
        ref={ref}
        style={{
          transform: to(
            [spring.rotateX, spring.rotateY, spring.scale],
            (rx, ry, s) =>
              `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) scale(${s})`
          ),
        }}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className={cn(
          "group flex h-full flex-col rounded-lg border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition-colors duration-500 sm:p-8",
          service.featured ? "border-gold/40 shadow-lg shadow-gold/10" : "hover:border-gold/20"
        )}
        data-cursor
      >
        <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-gold/30 bg-gold/10 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12">
          <Icon className="h-5 w-5 text-gold" />
        </div>
        {service.featured && (
          <span className="label-caps mb-4 text-gold">Most Popular</span>
        )}
        <h2 className="font-heading text-2xl font-semibold">{service.name}</h2>
        <p className="mt-2 text-sm text-muted-foreground">{service.description}</p>
        <p className="mt-6 font-heading text-4xl font-bold text-gold">
          {service.price.toLocaleString()} <span className="text-lg">TND</span>
        </p>
        {service.duration && (
          <p className="label-caps mt-1 text-muted-foreground">{service.duration}</p>
        )}
        <ul className="mt-8 flex-1 space-y-3">
          {service.features.map((f) => (
            <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
              <Check className="h-4 w-4 text-gold" />
              {f}
            </li>
          ))}
        </ul>
        <MagneticButton className="mt-8 w-full">
          <CinematicButton asChild className="w-full">
            <Link href={`/booking?service=${service.id}`}>Book Now</Link>
          </CinematicButton>
        </MagneticButton>
      </animated.div>
    </FadeUp>
  );
}

export function ServicesGrid({ services }: { services: Service[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
      {services.map((service, i) => (
        <ServiceCard3D key={service.id} service={service} index={i} />
      ))}
    </div>
  );
}
