import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/home/HeroSection";
import TrustIndicators from "@/components/home/TrustIndicators";
import DaikinBanner from "@/components/home/DaikinBanner";
import PopularServices from "@/components/home/PopularServices";
import BottomCTA from "@/components/home/BottomCTA";
import PageJsonLd from "@/components/seo/PageJsonLd";
import { createPageMetadata } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "AC Repair & Service in Ahmedabad",
  description:
    "Enquire about AC repair, installation, cleaning and maintenance in Ahmedabad. Share your AC issue and area by phone or WhatsApp to check service availability.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <PageJsonLd
        name="AC Repair & Service in Ahmedabad"
        description="Enquire about AC repair, installation, cleaning and maintenance in Ahmedabad. Share your AC issue and area by phone or WhatsApp to check service availability."
        path="/"
      />
      <Navbar />
      <main>
        <HeroSection />
        <TrustIndicators />
        <DaikinBanner />
        <PopularServices />
        <BottomCTA />
      </main>
      <Footer />
    </>
  );
}
