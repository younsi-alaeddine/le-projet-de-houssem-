import Link from "next/link";
import { Globe, Mail, MapPin } from "lucide-react";
import { SITE, NAV_LINKS } from "@/lib/constants";

export function PublicFooter() {
  return (
    <footer className="border-t border-border bg-surface-container-lowest">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-20 md:grid-cols-4 md:px-20">
        <div className="md:col-span-2">
          <h3 className="font-heading text-3xl font-bold">{SITE.name}</h3>
          <p className="mt-4 max-w-md text-muted-foreground">
            {SITE.description}
          </p>
          <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 text-gold" />
            {SITE.location}
          </div>
        </div>

        <div>
          <h4 className="label-caps mb-4 text-gold">Navigation</h4>
          <ul className="space-y-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="label-caps mb-4 text-gold">Connect</h4>
          <ul className="space-y-3 text-muted-foreground">
            <li>
              <a
                href={`mailto:${SITE.email}`}
                className="flex items-center gap-2 hover:text-foreground"
              >
                <Mail className="h-4 w-4" />
                {SITE.email}
              </a>
            </li>
            <li>
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-foreground"
              >
                <Globe className="h-4 w-4" />
                @houss_brs
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border py-6 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} {SITE.name}. All rights reserved.
      </div>
    </footer>
  );
}
