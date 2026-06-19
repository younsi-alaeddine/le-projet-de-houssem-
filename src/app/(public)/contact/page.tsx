import { generatePageMetadata } from "@/components/seo/json-ld";
import { ContactForm } from "@/components/forms/contact-form";
import { ContactMap } from "@/components/contact/contact-map";
import { FloatingActions } from "@/components/contact/floating-actions";
import { SplitText } from "@/components/animations/split-text";
import { BlurReveal } from "@/components/animations/blur-reveal";
import { FadeUp } from "@/components/animations/fade-up";
import { GlassCard } from "@/components/ui/glass-card";
import { SITE } from "@/lib/constants";

export const metadata = generatePageMetadata({
  title: "Contact",
  path: "/contact",
});

const faqs = [
  {
    q: "How far in advance should I book?",
    a: "We recommend booking 2-3 months ahead for weddings and 2-4 weeks for portrait sessions.",
  },
  {
    q: "Do you travel outside Djerba?",
    a: "Yes, we cover all of Tunisia and international destinations upon request.",
  },
  {
    q: "When will I receive my photos?",
    a: "Standard delivery is 2-3 weeks. Rush delivery available for an additional fee.",
  },
];

export default function ContactPage() {
  return (
    <div className="pt-24 pb-16 sm:pt-32 sm:pb-20">
      <div className="container-luxury">
        <BlurReveal className="mb-12 sm:mb-16">
          <p className="label-caps mb-3 text-gold">Contact</p>
          <SplitText as="h1" className="font-heading text-3xl font-bold sm:text-4xl md:text-5xl">
            Get in Touch
          </SplitText>
        </BlurReveal>

        <div className="grid gap-10 sm:gap-16 lg:grid-cols-2">
          <GlassCard className="p-5 sm:p-8">
            <ContactForm />
          </GlassCard>

          <div className="space-y-8">
            <FadeUp>
              <h2 className="font-heading text-2xl font-semibold">Direct Contact</h2>
              <div className="mt-4 space-y-3 text-muted-foreground">
                <p>Email: {SITE.email}</p>
                <p>Phone: {SITE.phone}</p>
                <p>Location: {SITE.location}</p>
              </div>
            </FadeUp>

            <ContactMap />

            <FadeUp delay={0.1}>
              <h2 className="font-heading text-2xl font-semibold">FAQ</h2>
              <div className="mt-4 space-y-4">
                {faqs.map((faq) => (
                  <div key={faq.q} className="border-b border-white/10 pb-4">
                    <h3 className="font-medium">{faq.q}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{faq.a}</p>
                  </div>
                ))}
              </div>
            </FadeUp>
          </div>
        </div>
      </div>

      <FloatingActions />
    </div>
  );
}
