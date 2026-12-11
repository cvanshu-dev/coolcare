import { BUSINESS, SITE_URL } from "@/lib/site";

export default function LocalBusinessJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": `${SITE_URL}/#business`,
    name: BUSINESS.name,
    description: BUSINESS.description,
    url: SITE_URL,
    telephone: `+${BUSINESS.phone}`,
    areaServed: {
      "@type": "City",
      name: BUSINESS.city,
    },
    knowsAbout: [
      "Air conditioner repair",
      "Air conditioner installation",
      "Air conditioner cleaning",
      "Air conditioner maintenance",
      "Air conditioner gas filling",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
