import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import AboutPage from "@/components/about/AboutPage";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "About Daikin",
  description:
    "Learn about Daikin AC repair, installation, cleaning and maintenance services serving Ahmedabad.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <>
      <Navbar />
      <main><AboutPage /></main>
      <Footer />
    </>
  );
}
