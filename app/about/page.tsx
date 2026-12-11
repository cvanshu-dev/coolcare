import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import AboutPage from "@/components/about/AboutPage";
import Footer from "@/components/layout/Footer";
import PageJsonLd from "@/components/seo/PageJsonLd";
import { createPageMetadata } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "About Our AC Service in Ahmedabad",
  description:
    "Learn about the AC repair, installation, cleaning and maintenance enquiries available in Ahmedabad, and how to confirm service scope and availability.",
  path: "/about",
});

export default function About() {
  return (
    <>
      <PageJsonLd
        name="About Our AC Service in Ahmedabad"
        description="Learn about the AC repair, installation, cleaning and maintenance enquiries available in Ahmedabad, and how to confirm service scope and availability."
        path="/about"
      />
      <Navbar />
      <main><AboutPage /></main>
      <Footer />
    </>
  );
}
