import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { IS_INDEXABLE, SITE_URL } from "@/lib/site";
import LocalBusinessJsonLd from "@/components/seo/LocalBusinessJsonLd";
import GoogleAnalytics from "@/components/seo/GoogleAnalytics";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-poppins" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "AC Repair & Service in Ahmedabad | Daikin",
    template: "%s | Daikin Ahmedabad",
  },
  description:
    "Enquire about AC repair, installation, cleaning and maintenance in Ahmedabad. Call or WhatsApp to share your AC issue and check service availability.",
  alternates: { canonical: "/" },
  robots: {
    index: IS_INDEXABLE,
    follow: true,
    googleBot: { index: IS_INDEXABLE, follow: true },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Daikin",
    title: "AC Repair & Service in Ahmedabad | Daikin",
    description:
      "AC repair, installation, cleaning and maintenance services in Ahmedabad.",
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: "AC Repair & Service in Ahmedabad | Daikin",
    description:
      "Independent AC repair, installation, cleaning and maintenance services in Ahmedabad.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${poppins.variable}`}>
        {IS_INDEXABLE ? <LocalBusinessJsonLd /> : null}
        <GoogleAnalytics />
        {children}
      </body>
    </html>
  );
}
