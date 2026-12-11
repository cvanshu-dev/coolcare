import type { Metadata } from "next";

const defaultSiteUrl = "https://coolcare-zeta.vercel.app";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || defaultSiteUrl
).replace(/\/+$/, "");

const hostname = new URL(SITE_URL).hostname;

export const IS_INDEXABLE =
  process.env.NODE_ENV === "production" &&
  process.env.NEXT_PUBLIC_INDEXING_ENABLED !== "false" &&
  hostname !== "localhost" &&
  hostname !== "127.0.0.1" &&
  !hostname.endsWith(".vercel.app");

export const BUSINESS = {
  name: "Daikin AC Repair & Service",
  description:
    "AC repair, installation, cleaning and maintenance services in Ahmedabad.",
  phone: "6388639424",
  displayPhone: "63886 39424",
  whatsappNumber: "916388639424",
  city: "Ahmedabad",
  state: "Gujarat",
  address: {
    streetAddress: "New SG Road, Gota",
    locality: "Ahmedabad",
    region: "Gujarat",
    postalCode: "382481",
    country: "IN",
    display: "New SG Road, Gota, Ahmedabad, Gujarat 382481",
  },
} as const;

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
};

export function createPageMetadata({
  title,
  description,
  path,
}: PageMetadataInput): Metadata {
  const fullTitle = `${title} | Daikin Ahmedabad`;
  const url = `${SITE_URL}${path}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: BUSINESS.name,
      title: fullTitle,
      description,
      url,
    },
    twitter: {
      card: "summary",
      title: fullTitle,
      description,
    },
  };
}
