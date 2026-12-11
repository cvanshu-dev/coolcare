import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ContactPage from "@/components/contact/ContactPage";

export const metadata: Metadata = {
  title: "Contact CoolCare | AC Service in Ahmedabad",
  description:
    "Contact CoolCare to enquire about AC repair, installation, cleaning and maintenance in Ahmedabad. Call or WhatsApp to book.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <>
      <Navbar />
      <main><ContactPage /></main>
      <Footer />
    </>
  );
}
