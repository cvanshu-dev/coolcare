import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import HeroSection from "@/components/home/HeroSection";
import TrustIndicators from "@/components/home/TrustIndicators";
import DaikinBanner from "@/components/home/DaikinBanner";
import PopularServices from "@/components/home/PopularServices";
import BottomCTA from "@/components/home/BottomCTA";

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