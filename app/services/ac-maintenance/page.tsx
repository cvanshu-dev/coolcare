import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ServiceLandingPage from "@/components/services/ServiceLandingPage";
import PageJsonLd from "@/components/seo/PageJsonLd";
import { createPageMetadata } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "AC Maintenance in Ahmedabad",
  description:
    "Enquire about AC maintenance in Ahmedabad. Ask about available service plans, visits, inclusions, exclusions and charges before you agree.",
  path: "/services/ac-maintenance",
});

export default function ACMaintenancePage() {
  return <><PageJsonLd
    name="AC Maintenance in Ahmedabad"
    description="Enquire about AC maintenance in Ahmedabad. Ask about available service plans, visits, inclusions, exclusions and charges before you agree."
    path="/services/ac-maintenance"
  /><Navbar /><main><ServiceLandingPage
    title="AC Maintenance in Ahmedabad"
    path="/services/ac-maintenance"
    intro="Routine maintenance can help identify issues before they become larger problems. Contact Daikin to discuss maintenance requirements for your air conditioner in Ahmedabad."
    symptoms={["You want to arrange periodic AC servicing.", "The unit has not been checked for an extended period.", "You want to discuss maintenance options for a home or workplace.", "You would like to ask about an annual maintenance contract (AMC), if available."]}
    details={["Share the AC type, brand and approximate age.", "Mention how frequently the unit is used.", "Tell us your area in Ahmedabad.", "Ask for the maintenance checklist, visit frequency and charges before accepting an AMC or service plan."]}
    bookingNote="Maintenance plans and included visits can differ. Ask Daikin to confirm the plan terms, exclusions, charges and availability in writing before enrolling."
    faqs={[
      { question: "Can I enquire about an AC maintenance plan or AMC?", answer: "AMC enquiries are listed on the website. Contact the team with your AC type and location to confirm whether a plan is currently available and what its terms include." },
      { question: "What should I check before accepting a maintenance plan?", answer: "Confirm the visit frequency, included tasks, exclusions, charges, validity period and any cancellation terms before agreeing to a plan." },
    ]}
  /></main><Footer /></>;
}
