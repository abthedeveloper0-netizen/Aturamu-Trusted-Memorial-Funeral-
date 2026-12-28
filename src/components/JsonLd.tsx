import { siteConfig } from "@/config/site";
import { getActiveCorridors } from "@/data/corridors";

export function JsonLd() {
  const corridors = getActiveCorridors();

  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": ["FuneralHome", "LocalBusiness"],
    name: siteConfig.businessName,
    description: siteConfig.tagline,
    url: siteConfig.siteUrl,
    telephone: siteConfig.dispatchPhone,
    email: siteConfig.dispatchEmail,
    priceRange: "Quote on request via WhatsApp",
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.officeAddress,
      addressLocality: siteConfig.cityState,
      addressCountry: "NG",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    areaServed: corridors.map((route) => ({
      "@type": "AdministrativeArea",
      name: route.name,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Funeral, Undertaking, and Ambulance Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "24/7 Emergency Medical Ambulance Dispatch",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Dedicated Hearse & Interstate Repatriation",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Undertaking, Embalming & Mortuary Care",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Tiered Multi-Day Funeral Coordination",
          },
        },
      ],
    },
  };

  if (siteConfig.coordinates) {
    schema.geo = {
      "@type": "GeoCoordinates",
      latitude: siteConfig.coordinates.lat,
      longitude: siteConfig.coordinates.lng,
    };
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}
