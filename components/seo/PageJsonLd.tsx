import { SITE_URL } from "@/lib/site";

type PageJsonLdProps = {
  name: string;
  description: string;
  path: string;
};

const breadcrumbLabels: Record<string, string> = {
  about: "About",
  contact: "Contact",
  faqs: "FAQs",
  "privacy-policy": "Privacy Policy",
  services: "Services",
  "ac-cleaning": "AC Cleaning",
  "ac-installation": "AC Installation",
  "ac-maintenance": "AC Maintenance",
  "ac-repair": "AC Repair",
  terms: "Terms",
  "why-choose-us": "Why Choose Us",
};

export default function PageJsonLd({
  name,
  description,
  path,
}: PageJsonLdProps) {
  const url = `${SITE_URL}${path}`;
  const segments = path.split("/").filter(Boolean);
  const breadcrumbItems = [
    { name: "Home", url: SITE_URL },
    ...segments.map((segment, index) => ({
      name: breadcrumbLabels[segment] ?? segment,
      url: `${SITE_URL}/${segments.slice(0, index + 1).join("/")}`,
    })),
  ];

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name,
        description,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#business` },
        inLanguage: "en-IN",
      },
      ...(segments.length
        ? [
            {
              "@type": "BreadcrumbList",
              itemListElement: breadcrumbItems.map((item, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: item.name,
                item: item.url,
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
