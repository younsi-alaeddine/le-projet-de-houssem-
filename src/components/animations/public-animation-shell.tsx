"use client";

import { useState, useEffect } from "react";
import { useLenis } from "@/hooks/use-lenis";
import { CustomCursor } from "@/components/animations/custom-cursor";
import { LoadingScreen } from "@/components/animations/loading-screen";
import { PageTransition } from "@/components/animations/page-transition";
import { prefersReducedMotion } from "@/lib/animation-config";

export function PublicAnimationShell({ children }: { children: React.ReactNode }) {
  const [loaded, setLoaded] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (sessionStorage.getItem("houss-loaded") || prefersReducedMotion()) {
      setLoaded(true);
    }
  }, []);

  useLenis(loaded && mounted);

  if (!mounted) {
    return <>{children}</>;
  }

  return (
    <>
      {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}
      {loaded && (
        <>
          <CustomCursor />
          <PageTransition>{children}</PageTransition>
        </>
      )}
    </>
  );
}
