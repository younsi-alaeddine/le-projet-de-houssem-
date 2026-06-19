"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";
import { SITE } from "@/lib/constants";
import { prefersReducedMotion } from "@/lib/animation-config";

export function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const shown = sessionStorage.getItem("houss-loaded");
    if (shown || prefersReducedMotion()) {
      setVisible(false);
      onComplete();
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        sessionStorage.setItem("houss-loaded", "1");
        setVisible(false);
        onComplete();
      },
    });

    tl.fromTo(
      ".loader-logo",
      { opacity: 0, y: 30, filter: "blur(10px)" },
      { opacity: 1, y: 0, filter: "blur(0px)", duration: 1, ease: "power3.out" }
    )
      .fromTo(
        ".loader-bar",
        { scaleX: 0 },
        { scaleX: 1, duration: 1.2, ease: "power2.inOut" },
        "-=0.3"
      )
      .to(".loader-screen", {
        yPercent: -100,
        duration: 0.9,
        ease: "power4.inOut",
        delay: 0.2,
      });

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  if (!visible) return null;

  return (
    <div className="loader-screen fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-background">
      <div className="loader-logo font-heading text-4xl font-bold tracking-tight md:text-6xl">
        {SITE.name}
      </div>
      <div className="mt-8 h-px w-48 origin-left overflow-hidden bg-border">
        <div className="loader-bar h-full w-full origin-left bg-gold" />
      </div>
      <p className="label-caps mt-6 text-muted-foreground">Loading Experience</p>
    </div>
  );
}
