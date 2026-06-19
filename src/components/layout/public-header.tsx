"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { CinematicButton } from "@/components/ui/cinematic-button";
import { ThemeToggle } from "@/components/theme/theme-toggle";

export function PublicHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-5 md:px-20">
        <Link
          href="/"
          className="font-heading text-xl font-bold tracking-tight text-foreground md:text-2xl"
        >
          {SITE.name}
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "label-caps text-muted-foreground transition-colors hover:text-gold",
                pathname === link.href && "text-gold"
              )}
            >
              {link.label}
            </Link>
          ))}
          <ThemeToggle />
          <CinematicButton asChild size="sm">
            <Link href="/booking">Book Session</Link>
          </CinematicButton>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle />
          <button
          type="button"
          className="md:hidden text-foreground"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="glass-nav mx-4 rounded-lg border border-border p-6 md:hidden">
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="label-caps text-muted-foreground hover:text-gold"
              >
                {link.label}
              </Link>
            ))}
            <CinematicButton asChild>
              <Link href="/booking" onClick={() => setOpen(false)}>
                Book Session
              </Link>
            </CinematicButton>
          </div>
        </div>
      )}
    </header>
  );
}
