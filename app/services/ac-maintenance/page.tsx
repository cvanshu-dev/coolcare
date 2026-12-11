import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ServiceLandingPage from "@/components/services/ServiceLandingPage";

export const metadata: Metadata = {
  title: "AC Maintenance in Ahmedabad",
  description: "Contact CoolCare about AC maintenance in Ahmedabad. Discuss routine servicing and available maintenance options.",
  alternates: { canonical: "/services/ac-maintenance" },
};

export default function ACMaintenancePage() {
  return <><Navbar /><main><ServiceLandingPage
    title="AC Maintenance in Ahmedabad"
    intro="Routine maintenance can help identify issues before they become larger problems. Contact CoolCare to discuss maintenance requirements for your air conditioner in Ahmedabad."
    symptoms={["You want to arrange periodic AC servicing.", "The unit has not been checked for an extended period.", "You want to discuss maintenance options for a home or workplace.", "You would like to ask about an annual maintenance contract (AMC), if available."]}
    details={["Share the AC type, brand and approximate age.", "Mention how frequently the unit is used.", "Tell us your area in Ahmedabad.", "Ask for the maintenance checklist, visit frequency and charges before accepting an AMC or service plan."]}
    bookingNote="Maintenance plans and included visits can differ. Ask CoolCare to confirm the plan terms, exclusions, charges and availability in writing before enrolling."
  /></main><Footer /></>;
}
