"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";
import { useMagnetic } from "@/hooks/use-magnetic";

interface MagneticButtonProps extends React.HTMLAttributes<HTMLDivElement> {
  asChild?: boolean;
  strength?: number;
}

export function MagneticButton({
  children,
  className,
  asChild = false,
  strength = 0.35,
  ...props
}: MagneticButtonProps) {
  const ref = useMagnetic(strength);
  const Comp = asChild ? Slot : "div";

  return (
    <Comp
      ref={ref}
      className={cn("inline-block will-change-transform", className)}
      data-cursor
      {...props}
    >
      {children}
    </Comp>
  );
}
