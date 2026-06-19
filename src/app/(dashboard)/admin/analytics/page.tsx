"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useEffect, useState } from "react";
import { GlassCard } from "@/components/ui/glass-card";

export default function AdminAnalyticsPage() {
  const [data, setData] = useState<{
    viewsByDay: { date: string; count: number }[];
    topPages: { path: string; views: number }[];
    pageViews: number;
    bookings: number;
  } | null>(null);

  useEffect(() => {
    fetch("/api/analytics")
      .then((r) => r.json())
      .then(setData)
      .catch(() => null);
  }, []);

  if (!data) {
    return <p className="text-muted-foreground">Loading analytics...</p>;
  }

  return (
    <div>
      <h1 className="font-heading text-3xl font-bold">Analytics</h1>
      <p className="mt-2 text-muted-foreground">Last 30 days performance</p>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <GlassCard className="p-6">
          <h2 className="font-heading mb-4 text-lg font-semibold">Page Views Over Time</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data.viewsByDay}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="date" stroke="#999" fontSize={12} />
              <YAxis stroke="#999" fontSize={12} />
              <Tooltip
                contentStyle={{ background: "#1f1f1f", border: "1px solid #333" }}
              />
              <Line type="monotone" dataKey="count" stroke="#d4af37" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </GlassCard>

        <GlassCard className="p-6">
          <h2 className="font-heading mb-4 text-lg font-semibold">Top Pages</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data.topPages.slice(0, 8)} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis type="number" stroke="#999" fontSize={12} />
              <YAxis dataKey="path" type="category" stroke="#999" fontSize={11} width={120} />
              <Tooltip
                contentStyle={{ background: "#1f1f1f", border: "1px solid #333" }}
              />
              <Bar dataKey="views" fill="#d4af37" radius={4} />
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>
    </div>
  );
}
