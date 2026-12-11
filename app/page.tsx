import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/home/HeroSection";
import TrustIndicators from "@/components/home/TrustIndicators";
import DaikinBanner from "@/components/home/DaikinBanner";
import PopularServices from "@/components/home/PopularServices";
import BottomCTA from "@/components/home/BottomCTA";

export const metadata: Metadata = {
  title: "AC Repair & Service in Ahmedabad",
  description:
    "Need AC repair in Ahmedabad? CoolCare offers AC installation, repair, cleaning and maintenance. Call or send a WhatsApp enquiry.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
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
