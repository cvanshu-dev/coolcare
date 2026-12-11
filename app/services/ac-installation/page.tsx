import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ServiceLandingPage from "@/components/services/ServiceLandingPage";
import PageJsonLd from "@/components/seo/PageJsonLd";
import { createPageMetadata } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "AC Installation in Ahmedabad",
  description:
    "Enquire about AC installation in Ahmedabad. Share the unit type, brand, model and installation location to confirm requirements, scope and charges.",
  path: "/services/ac-installation",
});

export default function ACInstallationPage() {
  return <><PageJsonLd
    name="AC Installation in Ahmedabad"
    description="Enquire about AC installation in Ahmedabad. Share the unit type, brand, model and installation location to confirm requirements, scope and charges."
    path="/services/ac-installation"
  /><Navbar /><main><ServiceLandingPage
    title="AC Installation in Ahmedabad"
    path="/services/ac-installation"
    intro="Planning to install an air conditioner at your home or workplace? Contact Daikin with the unit details and installation location to discuss the requirement and check availability in Ahmedabad."
    symptoms={["You have purchased a new split or window AC.", "You are planning to install an AC in a different room or property.", "You need to discuss the installation requirements before arranging a visit."]}
    details={["Share the AC brand, model and type.", "Mention whether the unit is new or being relocated.", "Describe the floor, room and installation location.", "Ask which installation items are included and whether any additional work may be chargeable."]}
    bookingNote="Installation requirements vary by unit and site conditions. Confirm the scope, materials, visit availability and total charges with Daikin before scheduling."
    faqs={[
      { question: "What should I share for an AC installation enquiry?", answer: "Provide the AC type, brand and model, whether it is new or being relocated, and the installation location in Ahmedabad." },
      { question: "Are installation materials and charges included?", answer: "Inclusions depend on the unit and site. Confirm the materials, additional work and total charges before scheduling an installation." },
    ]}
  /></main><Footer /></>;
}
