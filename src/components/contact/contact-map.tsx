"use client";

import { BlurReveal } from "@/components/animations/blur-reveal";
import { SITE } from "@/lib/constants";

export function ContactMap() {
  return (
    <BlurReveal className="overflow-hidden rounded-lg border border-white/10">
      <iframe
        title="Houss_BRS Location - Djerba"
        src="https://maps.google.com/maps?q=Djerba,Tunisia&z=11&output=embed"
        className="h-[400px] w-full grayscale invert transition-all duration-700 hover:grayscale-0 hover:invert-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <div className="border-t border-white/10 bg-surface-container p-4">
        <p className="label-caps text-gold">Studio Location</p>
        <p className="mt-1 text-sm text-muted-foreground">{SITE.location}</p>
      </div>
    </BlurReveal>
  );
}
