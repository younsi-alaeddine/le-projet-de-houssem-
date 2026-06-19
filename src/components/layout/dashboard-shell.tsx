"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import {
  DashboardSidebarNav,
  type DashboardNavItem,
} from "@/components/layout/dashboard-sidebar";

export function DashboardShell({
  children,
  nav,
  title,
}: {
  children: React.ReactNode;
  nav: readonly DashboardNavItem[];
  title: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex min-h-screen">
      <aside className="hidden w-64 shrink-0 border-r border-border bg-surface-container-low md:flex md:flex-col">
        <DashboardSidebarNav nav={nav} title={title} />
      </aside>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" className="w-[min(100vw-2rem,18rem)] gap-0 p-0">
          <DashboardSidebarNav
            nav={nav}
            title={title}
            onNavigate={() => setOpen(false)}
          />
        </SheetContent>
      </Sheet>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-40 flex items-center gap-3 border-b border-border bg-background/95 px-4 py-3 backdrop-blur supports-[padding:max(0px)]:pt-[max(0.75rem,env(safe-area-inset-top))] md:hidden">
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => setOpen(true)}
            aria-label="Open navigation menu"
          >
            <Menu className="h-5 w-5" />
          </Button>
          <p className="font-heading text-base font-semibold leading-tight">{title}</p>
        </header>

        <main className="flex-1 overflow-x-hidden bg-background p-4 sm:p-6 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
