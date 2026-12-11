import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageJsonLd from "@/components/seo/PageJsonLd";
import { createPageMetadata } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "AC Service FAQs in Ahmedabad",
  description:
    "Answers about AC repair, installation, cleaning and maintenance enquiries in Ahmedabad, including service areas, booking, charges and availability.",
  path: "/faqs",
});

const faqs = [
  { q: "How do I book an AC service with Daikin?", a: "Call 63886 39424 or use the WhatsApp link on this website. Share your AC brand, model, issue and area. Your appointment is not confirmed until Daikin responds and agrees on the details." },
  { q: "Which AC services can I enquire about?", a: "The website lists AC repair, installation, cleaning, maintenance, gas filling, AMC enquiries and spare-parts replacement. Contact Daikin to confirm whether your particular requirement can be handled." },
  { q: "Which AC brands do you service?", a: "Daikin provides AC service enquiries in Ahmedabad. Contact the team with your AC brand and model to confirm whether the required service is available." },
  { q: "Which areas do you cover?", a: "Daikin is based around Gota, Ahmedabad and accepts enquiries for service across Ahmedabad. Share your locality or PIN code so availability can be checked." },
  { q: "How much does AC repair or servicing cost?", a: "The cost depends on the AC type, fault, parts and work required. Describe the issue and ask for the applicable inspection, labour and parts charges before approving work." },
  { q: "What information should I share when enquiring?", a: "Share your name, contact number, area or PIN code, AC brand and model if known, the problem and a convenient time to discuss the service." },
  { q: "Does sending the website form confirm my booking?", a: "No. The current form opens WhatsApp with your enquiry pre-filled. You must press Send in WhatsApp, then wait for Daikin to confirm availability and appointment details." },
  { q: "Do you provide emergency or 24-hour service?", a: "This website does not currently confirm 24-hour or emergency availability. Call Daikin to ask about current availability." },
];

export default function FAQsPage() {
  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  return (
    <>
      <PageJsonLd
        name="AC Service FAQs in Ahmedabad"
        description="Answers about AC repair, installation, cleaning and maintenance enquiries in Ahmedabad, including service areas, booking, charges and availability."
        path="/faqs"
      />
      <Navbar />
      <main className="bg-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData).replace(/</g, "\\u003c") }}
        />
        <section className="bg-sky-50 px-5 py-12 sm:px-8">
          <div className="mx-auto max-w-[1000px]">
            <p className="text-xs font-extrabold uppercase tracking-[2px] text-sky-700">Help Centre</p>
            <h1 className="mt-2 text-3xl font-extrabold text-[#092c59]">AC Service FAQs</h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">Common questions about AC service enquiries with Daikin in Ahmedabad.</p>
          </div>
        </section>
        <section className="mx-auto max-w-[1000px] space-y-4 px-5 py-10 sm:px-8 sm:py-14">
          {faqs.map((faq) => (
            <article key={faq.q} className="rounded-lg border border-slate-200 p-5">
              <h2 className="font-bold text-[#102e55]">{faq.q}</h2>
              <p className="mt-2 text-sm leading-7 text-slate-600">{faq.a}</p>
            </article>
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}
