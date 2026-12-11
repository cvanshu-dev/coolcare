import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ServicesPage from "@/components/services/ServicesPage";

export const metadata: Metadata = {
  title: "AC Services in Ahmedabad",
  description:
    "Explore AC repair, installation, cleaning, gas filling and maintenance services from CoolCare in Ahmedabad.",
  alternates: { canonical: "/services" },
};

export default function Services() {
  return (
    <>
      <Navbar />
      <main><ServicesPage /></main>
      <Footer />
    </>
  );
}
