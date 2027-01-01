interface ServiceSchemaProps {
  id: string;
  name: string;
  serviceType: string;
  url: string;
  description: string;
  areaServed: string | string[];
  rating?: number;
  reviewCount?: number;
}

export function ServiceSchema({
  id,
  name,
  serviceType,
  url,
  description,
  areaServed,
  rating,
  reviewCount,
}: ServiceSchemaProps) {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "MovingCompany",
    "@id": `${url}#moving-company`,
    name: "Azer Asansör & Evden Eve Nakliyat",
    url,
    telephone: "+905424669631",
    priceRange: "₺₺",
    image: "https://www.azerasansor.com/images/hero-real.jpg",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Antalya",
      addressCountry: "TR",
    },
    areaServed: Array.isArray(areaServed)
      ? areaServed.map((area) => ({ "@type": "City", name: area }))
      : { "@type": "City", name: areaServed },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name,
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name,
            serviceType,
            description,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "22. Kata Kadar Mobil Asansör Kiralama",
            serviceType: "Asansörlü Nakliyat",
          },
        },
      ],
    },
  };

  if (rating && reviewCount) {
    schema.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: rating.toFixed(1),
      reviewCount,
      bestRating: "5",
      worstRating: "1",
    };
  }

  return (
    <script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
