import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const cinematicButtonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-semibold tracking-wide transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-gold text-black hover:bg-gold-light shadow-[inset_0_0_0_0.5px_rgba(255,255,255,0.2)]",
        ghost:
          "border border-border bg-transparent text-foreground hover:border-gold/50 hover:bg-muted",
        outline:
          "border border-gold/40 text-gold hover:bg-gold/10",
      },
      size: {
        default: "h-11 px-8 rounded",
        sm: "h-9 px-5 text-xs rounded",
        lg: "h-13 px-10 text-base rounded-md",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface CinematicButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof cinematicButtonVariants> {
  asChild?: boolean;
}

export function CinematicButton({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: CinematicButtonProps) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      className={cn(cinematicButtonVariants({ variant, size, className }))}
      {...props}
    />
  );
}
