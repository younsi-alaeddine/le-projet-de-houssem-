"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  BarChart3,
  Calendar,
  Camera,
  Heart,
  Images,
  LayoutDashboard,
  LogOut,
  Mail,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SITE } from "@/lib/constants";
import { ThemeToggle } from "@/components/theme/theme-toggle";

const iconMap = {
  LayoutDashboard,
  BarChart3,
  Calendar,
  Users,
  Images,
  Camera,
  Mail,
  Heart,
};

export interface DashboardNavItem {
  href: string;
  label: string;
  icon: keyof typeof iconMap;
}

export function DashboardSidebarNav({
  nav,
  title,
  onNavigate,
}: {
  nav: readonly DashboardNavItem[];
  title: string;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-border p-5 md:p-6">
        <Link href="/" className="font-heading text-xl font-bold" onClick={onNavigate}>
          {SITE.name}
        </Link>
        <p className="label-caps mt-1 text-gold">{title}</p>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-4">
        {nav.map((item) => {
          const Icon = iconMap[item.icon];
          const active =
            pathname === item.href ||
            (item.href !== "/admin" &&
              item.href !== "/client" &&
              pathname.startsWith(item.href));

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "relative flex items-center gap-3 rounded px-3 py-2.5 text-sm transition-all duration-300",
                active
                  ? "bg-gold/10 text-gold"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-border p-4">
        <div className="mb-3 flex justify-center">
          <ThemeToggle />
        </div>
        <button
          type="button"
          onClick={() => signOut({ callbackUrl: "/" })}
          className="flex w-full items-center gap-3 rounded px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </button>
      </div>
    </div>
  );
}
