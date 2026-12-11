import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ServicesPage from "@/components/services/ServicesPage";
import PageJsonLd from "@/components/seo/PageJsonLd";
import { createPageMetadata } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "AC Repair, Installation & Maintenance in Ahmedabad",
  description:
    "Explore AC repair, installation, cleaning and maintenance enquiries in Ahmedabad. Contact the team to confirm scope, charges and availability.",
  path: "/services",
});

export default function Services() {
  return (
    <>
      <PageJsonLd
        name="AC Repair, Installation & Maintenance in Ahmedabad"
        description="Explore AC repair, installation, cleaning and maintenance enquiries in Ahmedabad. Contact the team to confirm scope, charges and availability."
        path="/services"
      />
      <Navbar />
      <main><ServicesPage /></main>
      <Footer />
    </>
  );
}
