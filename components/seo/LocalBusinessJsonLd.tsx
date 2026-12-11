import { BUSINESS, SITE_URL } from "@/lib/site";

export default function LocalBusinessJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "HomeAndConstructionBusiness"],
        "@id": `${SITE_URL}/#business`,
        name: BUSINESS.name,
        description: BUSINESS.description,
        url: SITE_URL,
        telephone: `+91${BUSINESS.phone}`,
        areaServed: {
          "@type": "City",
          name: BUSINESS.city,
          containedInPlace: {
            "@type": "State",
            name: BUSINESS.state,
          },
        },
        knowsAbout: [
          "Air conditioner repair",
          "Air conditioner installation",
          "Air conditioner cleaning",
          "Air conditioner maintenance",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Daikin AC Repair & Service in Ahmedabad",
        publisher: { "@id": `${SITE_URL}/#business` },
        inLanguage: "en-IN",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
