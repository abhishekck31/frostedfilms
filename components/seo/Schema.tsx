import React from "react";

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
      "@type": "LocalBusiness",
      name: "FrostedFilms",
      image: "https://www.frostedfilms.in/og-image.jpg", // Ensure you have this
      "@id": "https://www.frostedfilms.in",
      url: "https://www.frostedfilms.in",
      telephone: "8088320993",
      priceRange: "₹100 - ₹135 per sqft",
      address: {
        "@type": "PostalAddress",
        streetAddress: "432, 5th Cross Rd, HBR Layout 2nd Block, 1st Stage",
        addressLocality: "Bengaluru",
        addressRegion: "KA",
        postalCode: "560043",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 13.0279,
        longitude: 77.6271, // Approximation for HBR layout 1st stage
      },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:00",
        closes: "18:00",
      },
      areaServed: [
        "Bengaluru",
        "HBR Layout",
        "Indiranagar",
        "Whitefield",
        "Koramangala",
        "Hebbal",
        "Yelahanka",
      ],
      ...data,
    };
  } else if (type === "Service") {
    schemaData = {
      "@context": "https://schema.org",
      "@type": "Service",
      provider: {
        "@type": "LocalBusiness",
        name: "FrostedFilms",
      },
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
