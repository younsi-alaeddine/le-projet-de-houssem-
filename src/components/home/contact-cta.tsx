import Link from "next/link";
import { BlurReveal } from "@/components/animations/blur-reveal";
import { ContactForm } from "@/components/forms/contact-form";
import { MagneticButton } from "@/components/animations/magnetic-button";
import { CinematicButton } from "@/components/ui/cinematic-button";
import { GlassCard } from "@/components/ui/glass-card";
import { SITE } from "@/lib/constants";

export function ContactCta() {
  return (
    <section className="section-stack">
      <div className="container-luxury">
        <div className="grid gap-16 lg:grid-cols-2">
          <BlurReveal>
            <p className="label-caps mb-3 text-gold">Get in Touch</p>
            <h2 className="font-heading text-4xl font-semibold md:text-5xl">
              Let&apos;s Create Something Extraordinary
            </h2>
            <p className="mt-6 text-muted-foreground">
              Ready to capture your story? Reach out for bookings, collaborations,
              or private gallery access.
            </p>
            <div className="mt-8 space-y-4">
              <p className="text-sm text-muted-foreground">
                <span className="text-gold">Email:</span> {SITE.email}
              </p>
              <p className="text-sm text-muted-foreground">
                <span className="text-gold">Location:</span> {SITE.location}
              </p>
            </div>
            <MagneticButton>
              <CinematicButton asChild variant="outline" className="mt-8">
                <Link href="/contact">Full Contact Page</Link>
              </CinematicButton>
            </MagneticButton>
          </BlurReveal>

          <BlurReveal>
            <GlassCard className="p-8">
              <ContactForm />
            </GlassCard>
          </BlurReveal>
        </div>
      </div>
    </section>
  );
}
