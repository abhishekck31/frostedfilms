import React from "react";
import { BUSINESS, PROFILES, SITE_URL, servicePages } from "@/lib/site";
import { areas } from "@/lib/areas";

type SchemaProps = {
  type: "LocalBusiness" | "Service" | "FAQPage" | "BreadcrumbList";
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: Record<string, unknown> | any[];
};

export default function Schema({ type, data }: SchemaProps) {
  let schemaData = {};

  if (type === "LocalBusiness") {
    schemaData = {
      "@context": "https://schema.org",
      "@type": "HomeAndConstructionBusiness",
      "@id": `${SITE_URL}/#business`,
      name: BUSINESS.name,
      alternateName: ["Frosted Films Bangalore", "FrostedFilms Bengaluru", "Frosted Film Bangalore"],
      description:
        "Frosted glass film, sun control film, decorative glass film, one way vision film and vinyl printing with professional installation across Bengaluru.",
      image: `${SITE_URL}/opengraph-image`,
      logo: `${SITE_URL}/icon.svg`,
      url: SITE_URL,
      telephone: BUSINESS.phone,
      email: BUSINESS.email,
      priceRange: "₹₹",
      foundingDate: BUSINESS.foundingYear,
      address: {
        "@type": "PostalAddress",
        streetAddress: BUSINESS.streetAddress,
        addressLocality: "Bengaluru",
        addressRegion: "KA",
        postalCode: BUSINESS.postalCode,
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: BUSINESS.geo.latitude,
        longitude: BUSINESS.geo.longitude,
      },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:00",
        closes: "18:00",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: BUSINESS.phone,
        contactType: "sales",
        areaServed: "IN",
        availableLanguage: ["English", "Kannada", "Hindi"],
      },
      sameAs: PROFILES,
      areaServed: [
        { "@type": "City", name: "Bengaluru" },
        ...areas.map((a) => ({ "@type": "Place", name: `${a.name}, Bengaluru` })),
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Glass Film & Printing Services",
        itemListElement: servicePages.map((s) => ({
          "@type": "Offer",
          url: `${SITE_URL}/${s.slug}`,
          itemOffered: { "@type": "Service", name: `${s.label} in Bengaluru` },
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: s.price,
            priceCurrency: "INR",
            unitCode: "FTK",
            unitText: "per sq.ft, installed",
          },
        })),
      },
      ...data,
    };
  } else if (type === "Service") {
    schemaData = {
      "@context": "https://schema.org",
      "@type": "Service",
      provider: { "@id": `${SITE_URL}/#business` },
      areaServed: {
        "@type": "City",
        name: "Bengaluru",
      },
      ...data,
    };
  } else if (type === "FAQPage") {
    schemaData = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: (data as Array<{ question: string; answer: string }>).map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    };
  } else if (type === "BreadcrumbList") {
    schemaData = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: (data as Array<{ name: string; item: string }>).map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: item.item,
      })),
    };
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
    />
  );
}
