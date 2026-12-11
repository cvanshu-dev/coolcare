import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ServiceLandingPage from "@/components/services/ServiceLandingPage";
import PageJsonLd from "@/components/seo/PageJsonLd";
import { createPageMetadata } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "AC Cleaning in Ahmedabad",
  description:
    "Enquire about AC cleaning in Ahmedabad. Share your AC type, brand, model and location, then confirm the cleaning scope and charges before booking.",
  path: "/services/ac-cleaning",
});

export default function ACCleaningPage() {
  return <><PageJsonLd
    name="AC Cleaning in Ahmedabad"
    description="Enquire about AC cleaning in Ahmedabad. Share your AC type, brand, model and location, then confirm the cleaning scope and charges before booking."
    path="/services/ac-cleaning"
  /><Navbar /><main><ServiceLandingPage
    title="AC Cleaning in Ahmedabad"
    path="/services/ac-cleaning"
    intro="Regular cleaning is part of air-conditioner care. Contact Daikin to discuss cleaning for your AC unit and confirm the available service options in Ahmedabad."
    symptoms={["Dust has collected around accessible filters or vents.", "Airflow seems weaker than usual.", "You notice an unpleasant smell when the AC runs.", "You want to discuss routine cleaning as part of AC maintenance."]}
    details={["Share whether the unit is split, window or another type.", "Mention the brand and model if you know them.", "Describe the cleaning you need and your location.", "Confirm what parts of the unit are included in the quoted cleaning service."]}
    bookingNote="Cleaning methods and scope depend on the AC model and its condition. Confirm the work included and charges before the appointment."
    faqs={[
      { question: "What details are useful for an AC cleaning enquiry?", answer: "Tell us whether the unit is split or window type, share its brand and model if known, describe the cleaning you need and provide your Ahmedabad locality or PIN code." },
      { question: "What does an AC cleaning visit include?", answer: "The cleaning scope depends on the unit and its condition. Confirm which components and tasks are included, and the charges, before agreeing to a visit." },
    ]}
  /></main><Footer /></>;
}
