import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ServiceLandingPage from "@/components/services/ServiceLandingPage";

export const metadata: Metadata = {
  title: "AC Installation in Ahmedabad",
  description: "Enquire about AC installation in Ahmedabad with CoolCare. Share the AC type, brand, model and installation location.",
  alternates: { canonical: "/services/ac-installation" },
};

export default function ACInstallationPage() {
  return <><Navbar /><main><ServiceLandingPage
    title="AC Installation in Ahmedabad"
    intro="Planning to install an air conditioner at your home or workplace? Contact CoolCare with the unit details and installation location to discuss the requirement and check availability in Ahmedabad."
    symptoms={["You have purchased a new split or window AC.", "You are planning to install an AC in a different room or property.", "You need to discuss the installation requirements before arranging a visit."]}
    details={["Share the AC brand, model and type.", "Mention whether the unit is new or being relocated.", "Describe the floor, room and installation location.", "Ask which installation items are included and whether any additional work may be chargeable."]}
    bookingNote="Installation requirements vary by unit and site conditions. Confirm the scope, materials, visit availability and total charges with CoolCare before scheduling."
  /></main><Footer /></>;
}
