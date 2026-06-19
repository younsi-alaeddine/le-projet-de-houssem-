import { SITE } from "@/lib/constants";

interface JsonLdProps {
  type?: "Organization" | "LocalBusiness" | "WebSite";
}

export function JsonLd({ type = "LocalBusiness" }: JsonLdProps) {
  const data = {
    "@context": "https://schema.org",
    "@type": type,
    name: SITE.title,
    description: SITE.description,
    url: SITE.url,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Djerba",
      addressCountry: "TN",
    },
    sameAs: [SITE.instagram],
    priceRange: "$$$$",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function generatePageMetadata({
  title,
  description,
  path = "",
  image,
}: {
  title: string;
  description?: string;
  path?: string;
  image?: string;
}) {
  const url = `${SITE.url}${path}`;
  const ogImage = image ?? `${SITE.url}/og-default.jpg`;

  return {
    title: `${title} | ${SITE.name}`,
    description: description ?? SITE.description,
    openGraph: {
      title,
      description: description ?? SITE.description,
      url,
      siteName: SITE.name,
      images: [{ url: ogImage, width: 1200, height: 630 }],
      locale: "en_US",
      type: "website" as const,
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description: description ?? SITE.description,
      images: [ogImage],
    },
    alternates: { canonical: url },
  };
}
