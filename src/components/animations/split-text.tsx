"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";
import { prefersReducedMotion } from "@/lib/animation-config";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface SplitTextProps {
  children: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  delay?: number;
  trigger?: boolean;
}

export function SplitText({
  children,
  className,
  as: Tag = "h2",
  delay = 0,
  trigger = true,
}: SplitTextProps) {
  const ref = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (prefersReducedMotion()) {
      el.textContent = children;
      setReady(true);
      return;
    }

    const words = children.split(" ");
    el.innerHTML = words
      .map(
        (w) =>
          `<span class="split-word inline-block overflow-hidden"><span class="split-inner inline-block">${w}&nbsp;</span></span>`
      )
      .join("");

    const inners = el.querySelectorAll(".split-inner");

    const anim = gsap.fromTo(
      inners,
      { yPercent: 110, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.04,
        delay,
        ease: "power4.out",
        scrollTrigger: trigger
          ? { trigger: el, start: "top 85%", toggleActions: "play none none reverse" }
          : undefined,
      }
    );

    setReady(true);

    return () => {
      anim.kill();
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === el) t.kill();
      });
    };
  }, [children, delay, trigger]);

  return (
    <Tag
      ref={ref as never}
      className={cn(className, !ready && "opacity-0")}
      aria-label={children}
    >
      {children}
    </Tag>
  );
}
