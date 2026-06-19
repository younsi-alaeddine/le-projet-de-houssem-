import { PublicHeader } from "@/components/layout/public-header";
import { PublicFooter } from "@/components/layout/public-footer";
import { PublicAnimationShell } from "@/components/animations/public-animation-shell";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <PublicAnimationShell>
      <PublicHeader />
      <main>{children}</main>
      <PublicFooter />
    </PublicAnimationShell>
  );
}
