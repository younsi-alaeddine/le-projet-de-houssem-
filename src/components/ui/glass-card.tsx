import { cn } from "@/lib/utils";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
}

export function GlassCard({
  className,
  hover = false,
  children,
  ...props
}: GlassCardProps) {
  return (
    <div
      className={cn(
        "rounded-lg border border-border bg-background/60 backdrop-blur-xl",
        hover &&
          "transition-all duration-500 hover:border-gold/30 hover:bg-muted/80",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
