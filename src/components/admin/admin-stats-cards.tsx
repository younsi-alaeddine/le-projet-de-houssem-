"use client";

import { AnimatedCounter } from "@/components/animations/animated-counter";
import { GlassCard } from "@/components/ui/glass-card";
import { motion } from "framer-motion";

export function AdminStatsCards({
  stats,
}: {
  stats: { label: string; value: number }[];
}) {
  return (
    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1, duration: 0.5 }}
        >
          <GlassCard className="p-6">
            <p className="label-caps text-muted-foreground">{stat.label}</p>
            <p className="mt-2 font-heading text-4xl font-bold text-gold">
              <AnimatedCounter value={stat.value} />
            </p>
          </GlassCard>
        </motion.div>
      ))}
    </div>
  );
}
