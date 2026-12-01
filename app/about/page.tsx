import Navbar from "@/components/layout/Navbar";
import AboutPage from "@/components/about/AboutPage";
import Footer from "@/components/layout/Footer";

export default function About() {
  return (
    <>
      <Navbar />
      <main>
        <AboutPage />
      </main>
        <Footer />
    </>
  );
}