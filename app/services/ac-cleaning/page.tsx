import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ServiceLandingPage from "@/components/services/ServiceLandingPage";

export const metadata: Metadata = {
  title: "AC Cleaning in Ahmedabad",
  description: "Enquire about AC cleaning in Ahmedabad. Contact CoolCare with your AC type, model and location.",
  alternates: { canonical: "/services/ac-cleaning" },
};

export default function ACCleaningPage() {
  return <><Navbar /><main><ServiceLandingPage
    title="AC Cleaning in Ahmedabad"
    intro="Regular cleaning is part of air-conditioner care. Contact CoolCare to discuss cleaning for your AC unit and confirm the available service options in Ahmedabad."
    symptoms={["Dust has collected around accessible filters or vents.", "Airflow seems weaker than usual.", "You notice an unpleasant smell when the AC runs.", "You want to discuss routine cleaning as part of AC maintenance."]}
    details={["Share whether the unit is split, window or another type.", "Mention the brand and model if you know them.", "Describe the cleaning you need and your location.", "Confirm what parts of the unit are included in the quoted cleaning service."]}
    bookingNote="Cleaning methods and scope depend on the AC model and its condition. Confirm the work included and charges before the appointment."
  /></main><Footer /></>;
}
