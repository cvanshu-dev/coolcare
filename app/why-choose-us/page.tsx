import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhyChooseUsPage from "@/components/why-choose-us/WhyChooseUsPage";

export const metadata: Metadata = {
  title: "Why Choose CoolCare",
  description:
    "See how CoolCare approaches AC repair, installation and maintenance service enquiries across Ahmedabad.",
  alternates: { canonical: "/why-choose-us" },
};

export default function WhyChooseUs() {
  return (
    <>
      <Navbar />
      <main><WhyChooseUsPage /></main>
      <Footer />
    </>
  );
}
