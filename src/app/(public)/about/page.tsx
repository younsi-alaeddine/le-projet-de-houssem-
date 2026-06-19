import { generatePageMetadata } from "@/components/seo/json-ld";
import { FadeIn } from "@/components/animations/motion";
import { GlassCard } from "@/components/ui/glass-card";
import { GsapReveal } from "@/components/animations/gsap-reveal";

export const metadata = generatePageMetadata({
  title: "About",
  description: "Meet Houss_BRS — luxury photographer based in Djerba, Tunisia.",
  path: "/about",
});

const timeline = [
  { year: "2015", event: "Started professional photography in Djerba" },
  { year: "2018", event: "First international fashion editorial" },
  { year: "2021", event: "Award-winning wedding portfolio" },
  { year: "2024", event: "500+ sessions completed" },
];

const equipment = [
  "Sony A7R V",
  "Leica Q3",
  "DJI Mavic 3 Pro",
  "Profoto B10X Plus",
  "Zeiss Otus Lenses",
];

export default function AboutPage() {
  return (
    <div className="pt-24 pb-16 sm:pt-32 sm:pb-20">
      <div className="container-luxury">
        <FadeIn className="mb-12 sm:mb-20">
          <p className="label-caps mb-3 text-gold">The Artist</p>
          <h1 className="font-heading max-w-3xl text-3xl font-bold sm:text-4xl md:text-5xl lg:text-6xl">
            Crafting Visual Narratives with Cinematic Precision
          </h1>
        </FadeIn>

        <div className="grid gap-16 lg:grid-cols-2">
          <GsapReveal>
            <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-surface-container">
              <video
                autoPlay
                muted
                loop
                playsInline
                className="absolute inset-0 h-full w-full object-cover"
                aria-label="Houss_BRS photographer at work"
              >
                <source src="/videos/about-photographer.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            </div>
          </GsapReveal>

          <div className="space-y-8">
            <FadeIn>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Based in Djerba, Tunisia, Houss_BRS specializes in luxury
                photography that blends architectural precision with emotional
                storytelling. Every project is approached as a cinematic
                narrative — from intimate portraits to grand wedding celebrations.
              </p>
            </FadeIn>

            <GsapReveal>
              <h2 className="font-heading text-2xl font-semibold">Timeline</h2>
              <div className="mt-6 space-y-4">
                {timeline.map((t) => (
                  <GlassCard key={t.year} className="flex gap-6 p-4">
                    <span className="label-caps text-gold">{t.year}</span>
                    <span className="text-muted-foreground">{t.event}</span>
                  </GlassCard>
                ))}
              </div>
            </GsapReveal>

            <GsapReveal>
              <h2 className="font-heading text-2xl font-semibold">Equipment</h2>
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {equipment.map((item) => (
                  <li key={item} className="label-caps text-muted-foreground">
                    {item}
                  </li>
                ))}
              </ul>
            </GsapReveal>
          </div>
        </div>
      </div>
    </div>
  );
}
