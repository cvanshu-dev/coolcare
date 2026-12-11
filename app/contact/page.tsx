import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ContactPage from "@/components/contact/ContactPage";
import PageJsonLd from "@/components/seo/PageJsonLd";
import { createPageMetadata } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Contact for AC Service in Ahmedabad",
  description:
    "Call or WhatsApp about AC repair, installation, cleaning and maintenance in Ahmedabad. Share your locality or PIN code to check service availability.",
  path: "/contact",
});

export default function Contact() {
  return (
    <>
      <PageJsonLd
        name="Contact for AC Service in Ahmedabad"
        description="Call or WhatsApp about AC repair, installation, cleaning and maintenance in Ahmedabad. Share your locality or PIN code to check service availability."
        path="/contact"
      />
      <Navbar />
      <main><ContactPage /></main>
      <Footer />
    </>
  );
}
