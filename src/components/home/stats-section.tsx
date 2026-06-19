import { AnimatedCounter } from "@/components/animations/animated-counter";
import { BlurReveal } from "@/components/animations/blur-reveal";
import { GlassCard } from "@/components/ui/glass-card";

const stats = [
  { value: 500, suffix: "+", label: "Sessions" },
  { value: 15, suffix: "+", label: "Awards" },
  { value: 10, suffix: "", label: "Years Experience" },
];

export function StatsSection() {
  return (
    <section className="section-stack border-y border-border bg-surface-container-lowest">
      <div className="container-luxury">
        <div className="grid gap-8 md:grid-cols-3">
          {stats.map((stat) => (
            <BlurReveal key={stat.label}>
              <GlassCard className="p-8 text-center" hover>
                <p className="font-heading text-5xl font-bold text-gold md:text-6xl">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="label-caps mt-3 text-muted-foreground">
                  {stat.label}
                </p>
              </GlassCard>
            </BlurReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
