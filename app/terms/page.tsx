import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Website Terms",
  description: "Website terms for using CoolCare's AC service enquiry website.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return <><Navbar /><main className="bg-white"><section className="mx-auto max-w-[900px] px-5 py-12 sm:px-8 sm:py-16"><h1 className="text-3xl font-extrabold text-[#092c59]">Website Terms</h1><p className="mt-3 text-sm text-slate-500">Last updated: 11 December 2026</p><div className="mt-8 space-y-7 text-sm leading-7 text-slate-700">
    <section><h2 className="text-lg font-bold text-[#102e55]">1. Website information</h2><p>This website provides general information about CoolCare and a way to make AC service enquiries in Ahmedabad. Website content is not a technical diagnosis, inspection report, quotation or confirmation that a particular service is available.</p></section>
    <section><h2 className="text-lg font-bold text-[#102e55]">2. Enquiries and appointments</h2><p>Submitting or preparing an enquiry does not create a confirmed booking. An appointment is confirmed only after CoolCare communicates and agrees the service scope, location, date, time and applicable charges with you.</p></section>
    <section><h2 className="text-lg font-bold text-[#102e55]">3. Estimates and charges</h2><p>Any estimate may depend on inspection, AC model, fault, site conditions, labour and parts. Ask for the applicable charges and scope before authorising work. Do not treat general website descriptions as a fixed price list.</p></section>
    <section><h2 className="text-lg font-bold text-[#102e55]">4. Service availability</h2><p>Service availability depends on location, technician capacity, parts and the nature of the request. CoolCare may need to decline or reschedule an enquiry where the requested service cannot be provided.</p></section>
    <section><h2 className="text-lg font-bold text-[#102e55]">5. Independent service business</h2><p>CoolCare is an independent AC service business. It is not represented on this website as an authorised service centre, dealer or agent of Daikin or any other AC manufacturer. Manufacturer names are used only to identify equipment brands where relevant to a customer enquiry.</p></section>
    <section><h2 className="text-lg font-bold text-[#102e55]">6. Customer responsibilities</h2><p>Provide accurate contact, location and equipment details. Before a visit, make sure the technician can safely access the equipment and let CoolCare know about any relevant site restrictions or safety concerns.</p></section>
    <section><h2 className="text-lg font-bold text-[#102e55]">7. Warranty and cancellation</h2><p>Any workmanship or parts warranty, exclusions, cancellation charges or rescheduling conditions must be confirmed directly with CoolCare before work is approved. This website does not promise a specific warranty or cancellation entitlement.</p></section>
    <section><h2 className="text-lg font-bold text-[#102e55]">8. Website use and updates</h2><p>Do not misuse the website, attempt unauthorised access or submit false or abusive enquiries. Website information may be changed or corrected without notice.</p></section>
    <section><h2 className="text-lg font-bold text-[#102e55]">9. Contact</h2><p>For questions about these terms, contact CoolCare at <a className="font-semibold text-sky-700" href="tel:6388639424">63886 39424</a>.</p></section>
  </div></section></main><Footer /></>;
}
