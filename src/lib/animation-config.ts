export const ANIMATION = {
  ease: {
    luxury: "power3.out",
    cinematic: "power4.out",
    smooth: "power2.inOut",
  },
  duration: {
    fast: 0.4,
    normal: 0.8,
    slow: 1.2,
    cinematic: 1.6,
  },
  stagger: 0.08,
  lenis: {
    duration: 1.2,
    lerp: 0.08,
    smoothWheel: true,
  },
} as const;

export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function isTouchDevice() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(pointer: coarse)").matches;
}
