import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ServiceLandingPage from "@/components/services/ServiceLandingPage";

export const metadata: Metadata = {
  title: "AC Repair in Ahmedabad",
  description: "Contact CoolCare about AC repair in Ahmedabad. Share your AC brand, model, symptoms and location to discuss service availability.",
  alternates: { canonical: "/services/ac-repair" },
};

export default function ACRepairPage() {
  return <><Navbar /><main><ServiceLandingPage
    title="AC Repair in Ahmedabad"
    intro="If your air conditioner is not cooling properly, leaking water, making unusual sounds or refusing to start, contact CoolCare with the details. We provide independent AC service enquiries across Ahmedabad."
    symptoms={["AC is running but not cooling as expected.", "Water is dripping from the indoor unit.", "The AC makes unusual sounds or gives an unexpected smell.", "The unit does not switch on or stops during operation."]}
    details={["Share the AC brand and model, if available.", "Describe when the issue started and what you have noticed.", "Mention your area or PIN code in Ahmedabad.", "Ask for the applicable inspection and repair charges before confirming work."]}
    bookingNote="The cause of a fault and the appropriate repair can only be confirmed after the unit is assessed. Service availability, scope and charges should be agreed before work begins."
  /></main><Footer /></>;
}
