import Link from "next/link";
import { ArrowRight, CheckCircle2, Phone, MessageCircle } from "lucide-react";
import { BUSINESS, SITE_URL } from "@/lib/site";

type ServiceLandingPageProps = {
  title: string;
  intro: string;
  symptoms: string[];
  details: string[];
  bookingNote: string;
};

export default function ServiceLandingPage({
  title,
  intro,
  symptoms,
  details,
  bookingNote,
}: ServiceLandingPageProps) {
  const serviceData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: title,
    serviceType: title,
    description: intro,
    areaServed: {
      "@type": "City",
      name: BUSINESS.city,
    },
    provider: {
      "@type": "HomeAndConstructionBusiness",
      "@id": `${SITE_URL}/#business`,
      name: BUSINESS.name,
      url: SITE_URL,
      telephone: `+${BUSINESS.phone}`,
    },
  };

  return (
    <div className="bg-white text-slate-800">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceData).replace(/</g, "\\u003c") }}
      />
      <section className="bg-gradient-to-r from-white to-sky-50">
        <div className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8 lg:py-16">
          <p className="text-xs font-extrabold uppercase tracking-[2px] text-sky-700">CoolCare · Ahmedabad</p>
          <h1 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight text-[#092c59] sm:text-4xl">{title}</h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">{intro}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href="tel:6388639424" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#0876b9] px-5 text-sm font-bold text-white hover:bg-[#075b9c]"><Phone size={17} /> Call 63886 39424</a>
            <a href="https://wa.me/916388639424" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-sky-200 bg-white px-5 text-sm font-bold text-[#075b9c] hover:bg-sky-50"><MessageCircle size={17} /> WhatsApp CoolCare</a>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1200px] gap-8 px-5 py-12 sm:px-8 lg:grid-cols-2 lg:py-16">
        <article>
          <h2 className="text-xl font-extrabold text-[#102e55] sm:text-2xl">When to enquire about {title.toLowerCase()}</h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">The following are examples of issues or requirements customers commonly discuss when arranging this type of AC service:</p>
          <ul className="mt-5 space-y-3">
            {symptoms.map((item) => <li key={item} className="flex items-start gap-3 text-sm leading-6 text-slate-700"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-sky-700" />{item}</li>)}
          </ul>
        </article>
        <article className="rounded-lg border border-slate-200 bg-slate-50 p-6">
          <h2 className="text-xl font-extrabold text-[#102e55]">Before you book</h2>
          <ul className="mt-5 space-y-3">
            {details.map((item) => <li key={item} className="flex items-start gap-3 text-sm leading-6 text-slate-700"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-sky-700" />{item}</li>)}
          </ul>
          <p className="mt-5 rounded-md bg-white p-4 text-sm leading-6 text-slate-600">{bookingNote}</p>
        </article>
      </section>

      <section className="bg-[#075b9c] px-5 py-10 text-white sm:px-8">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div><h2 className="text-xl font-extrabold">Need help with your AC in Ahmedabad?</h2><p className="mt-2 text-sm text-sky-100">Contact CoolCare to discuss your requirement and check service availability.</p></div>
          <Link href="/contact" className="inline-flex min-h-11 items-center gap-2 rounded-md bg-white px-5 text-sm font-extrabold text-[#075b9c] hover:bg-sky-50">Send an enquiry <ArrowRight size={17} /></Link>
        </div>
      </section>
    </div>
  );
}
