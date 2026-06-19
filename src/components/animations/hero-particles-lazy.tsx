"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";

const ParticlesCanvas = dynamic(
  () => import("./hero-particles").then((m) => m.HeroParticles),
  { ssr: false }
);

export function HeroParticlesLazy() {
  return (
    <div className="hidden md:block">
      <Suspense fallback={null}>
        <ParticlesCanvas />
      </Suspense>
    </div>
  );
}
