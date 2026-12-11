const defaultSiteUrl = "https://coolcare-zeta.vercel.app";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || defaultSiteUrl
).replace(/\/+$/, "");

const hostname = new URL(SITE_URL).hostname;

export const IS_INDEXABLE =
  process.env.NEXT_PUBLIC_INDEXING_ENABLED === "true" &&
  !hostname.endsWith("vercel.app");

export const BUSINESS = {
  name: "CoolCare",
  description:
    "Independent air conditioning repair, installation, cleaning and maintenance services in Ahmedabad.",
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
