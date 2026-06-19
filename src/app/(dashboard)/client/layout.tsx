import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { CLIENT_NAV } from "@/lib/constants";

export default async function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session?.user) redirect("/login");

  return (
    <DashboardShell nav={CLIENT_NAV} title="Client Portal">
      {children}
    </DashboardShell>
  );
}
