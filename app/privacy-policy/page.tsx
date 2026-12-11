import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageJsonLd from "@/components/seo/PageJsonLd";
import { createPageMetadata } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Privacy Policy",
  description:
    "Read how contact details and other information shared through the AC service enquiry website may be used.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return <><PageJsonLd name="Privacy Policy" description="Read how contact details and other information shared through the AC service enquiry website may be used." path="/privacy-policy" /><Navbar /><main className="bg-white"><section className="mx-auto max-w-[900px] px-5 py-12 sm:px-8 sm:py-16"><h1 className="text-3xl font-extrabold text-[#092c59]">Privacy Policy</h1><p className="mt-3 text-sm text-slate-500">Last updated: 11 December 2026</p><div className="mt-8 space-y-7 text-sm leading-7 text-slate-700">
    <section><h2 className="text-lg font-bold text-[#102e55]">1. Information you provide</h2><p>When you contact Daikin, you may choose to share your name, phone number, area or address, AC brand and model, service requirement, and other details needed to respond to your enquiry.</p></section>
    <section><h2 className="text-lg font-bold text-[#102e55]">2. How the current enquiry form works</h2><p>The website enquiry form currently prepares a message and opens WhatsApp. It does not submit the form to a Daikin website database. You must press Send in WhatsApp to transmit the message. WhatsApp and its providers process information under their own terms and privacy policy.</p></section>
    <section><h2 className="text-lg font-bold text-[#102e55]">3. How information may be used</h2><p>Information you send directly to Daikin may be used to respond to your enquiry, check service availability, discuss estimates and appointments, coordinate a visit, and provide customer support related to the request.</p></section>
    <section><h2 className="text-lg font-bold text-[#102e55]">4. Website analytics</h2><p>If a Google Analytics measurement ID is configured, the website displays an analytics consent choice. Google Analytics is loaded only after you accept. If you reject, the analytics script is not loaded. You can clear the website&apos;s stored preference in your browser settings. Google processes data under its own terms and privacy policy.</p></section>
    <section><h2 className="text-lg font-bold text-[#102e55]">5. Sharing and service providers</h2><p>Do not send payment credentials, passwords, government identity numbers or other sensitive information through the enquiry form. If you contact Daikin through WhatsApp, that platform&apos;s processing is governed by its own policies. Information may also be disclosed where required by applicable law.</p></section>
    <section><h2 className="text-lg font-bold text-[#102e55]">6. Retention and security</h2><p>Messages sent to Daikin may remain in the communication accounts and devices used to handle enquiries. Do not assume that messages sent through third-party services are deleted when you close this website. Reasonable care should be taken to restrict access to customer communications.</p></section>
    <section><h2 className="text-lg font-bold text-[#102e55]">7. Your choices</h2><p>You may choose not to submit an enquiry. If you want to ask about or correct information you previously sent to Daikin, contact the business using the phone or WhatsApp details on the Contact page. Deletion from third-party platforms may need to be requested from those providers separately.</p></section>
    <section><h2 className="text-lg font-bold text-[#102e55]">8. Changes</h2><p>This policy may be updated when the website&apos;s features or information-handling practices change. The updated version will be published on this page with a revised date.</p></section>
    <section><h2 className="text-lg font-bold text-[#102e55]">9. Contact</h2><p>For privacy questions, contact Daikin at <a className="font-semibold text-sky-700" href="tel:6388639424">63886 39424</a>.</p></section>
  </div></section></main><Footer /></>;
}
