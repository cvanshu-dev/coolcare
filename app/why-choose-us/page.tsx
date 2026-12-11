import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhyChooseUsPage from "@/components/why-choose-us/WhyChooseUsPage";
import PageJsonLd from "@/components/seo/PageJsonLd";
import { createPageMetadata } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Choosing AC Service in Ahmedabad",
  description:
    "See how AC service enquiries are handled: share your issue and location, discuss service options and charges, and confirm availability before work.",
  path: "/why-choose-us",
});

export default function WhyChooseUs() {
  return (
    <>
      <PageJsonLd
        name="Choosing AC Service in Ahmedabad"
        description="See how AC service enquiries are handled: share your issue and location, discuss service options and charges, and confirm availability before work."
        path="/why-choose-us"
      />
      <Navbar />
      <main><WhyChooseUsPage /></main>
      <Footer />
    </>
  );
}
