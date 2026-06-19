import { generatePageMetadata } from "@/components/seo/json-ld";
import { BookingForm } from "@/components/forms/booking-form";
import { FadeIn } from "@/components/animations/motion";
import { GlassCard } from "@/components/ui/glass-card";
import { prisma } from "@/lib/prisma";

export const metadata = generatePageMetadata({
  title: "Book a Session",
  path: "/booking",
});

const fallbackServices = [
  { id: "1", name: "Essential Session", price: 800 },
  { id: "2", name: "Premium Wedding", price: 3500 },
  { id: "3", name: "Commercial Campaign", price: 5000 },
];

export default async function BookingPage() {
  let services = fallbackServices;

  try {
    const dbServices = await prisma.service.findMany({
      select: { id: true, name: true, price: true },
      orderBy: { order: "asc" },
    });
    if (dbServices.length) services = dbServices;
  } catch {
    // fallback
  }

  return (
    <div className="pt-24 pb-16 sm:pt-32 sm:pb-20">
      <div className="container-luxury max-w-2xl">
        <FadeIn className="mb-8 text-center sm:mb-12">
          <p className="label-caps mb-3 text-gold">Booking</p>
          <h1 className="font-heading text-3xl font-bold sm:text-4xl md:text-5xl">Reserve Your Session</h1>
          <p className="mt-4 text-muted-foreground">
            Fill out the form below and we&apos;ll confirm availability within 24 hours.
          </p>
        </FadeIn>

        <GlassCard className="p-5 sm:p-8">
          <BookingForm services={services} />
        </GlassCard>
      </div>
    </div>
  );
}
