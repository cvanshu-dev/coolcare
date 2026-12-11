import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ServiceLandingPage from "@/components/services/ServiceLandingPage";
import PageJsonLd from "@/components/seo/PageJsonLd";
import { createPageMetadata } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "AC Repair in Ahmedabad",
  description:
    "Enquire about AC repair in Ahmedabad. Share your AC brand, model, symptoms and locality or PIN code to check service availability and discuss charges.",
  path: "/services/ac-repair",
});

export default function ACRepairPage() {
  return <><PageJsonLd
    name="AC Repair in Ahmedabad"
    description="Enquire about AC repair in Ahmedabad. Share your AC brand, model, symptoms and locality or PIN code to check service availability and discuss charges."
    path="/services/ac-repair"
  /><Navbar /><main><ServiceLandingPage
    title="AC Repair in Ahmedabad"
    path="/services/ac-repair"
    intro="If your air conditioner is not cooling properly, leaking water, making unusual sounds or refusing to start, contact Daikin with the details. Daikin provides AC repair services across Ahmedabad."
    symptoms={["AC is running but not cooling as expected.", "Water is dripping from the indoor unit.", "The AC makes unusual sounds or gives an unexpected smell.", "The unit does not switch on or stops during operation."]}
    details={["Share the AC brand and model, if available.", "Describe when the issue started and what you have noticed.", "Mention your area or PIN code in Ahmedabad.", "Ask for the applicable inspection and repair charges before confirming work."]}
    bookingNote="The cause of a fault and the appropriate repair can only be confirmed after the unit is assessed. Service availability, scope and charges should be agreed before work begins."
    faqs={[
      { question: "What information helps with an AC repair enquiry?", answer: "Share the AC brand and model if known, describe the symptoms and when they occur, and provide your Ahmedabad locality or PIN code." },
      { question: "Can the repair cost be confirmed before work starts?", answer: "The issue and required work may need assessment first. Ask for the applicable inspection, labour and parts charges, and approve the scope before work begins." },
    ]}
  /></main><Footer /></>;
}
