"use client";

import type { FormEvent } from "react";
import Link from "next/link";
import { Phone, MapPin, Send, ArrowRight } from "lucide-react";

const services = [
  "AC Installation",
  "AC Repair",
  "AC Cleaning",
  "AMC Plans",
  "Gas Filling",
  "Spare Parts Replacement",
];

export default function ContactPage() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const service = String(data.get("service") || "").trim();
    const message = String(data.get("message") || "").trim();
    const consent = data.get("consent") === "on";

    if (!name || !phone || !service || !message || !consent) return;

    window.gtag?.("event", "generate_lead", { method: "whatsapp_form" });

    const enquiry = [
      "Hello CoolCare, I want to enquire about AC service.",
      "",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Service: ${service}`,
      `Message: ${message}`,
      "Location: Ahmedabad",
    ].join("\n");

    window.open(
      `https://wa.me/916388639424?text=${encodeURIComponent(enquiry)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="bg-white text-slate-800">
      <section className="bg-gradient-to-r from-white to-sky-50">
        <div className="mx-auto max-w-[1400px] px-5 pb-7 pt-10 sm:px-8 lg:pt-12">
          <h1 className="text-3xl font-extrabold tracking-tight text-[#092c59] sm:text-4xl">Contact CoolCare</h1>
          <p className="mt-2 text-base font-bold text-[#0879ba] sm:text-lg">AC Repair &amp; Service Enquiries in Ahmedabad</p>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">Call or send your service details on WhatsApp. We serve AC service enquiries across Ahmedabad.</p>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 py-9 sm:px-8 lg:py-12">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[0.85fr_1fr_1.05fr] lg:gap-7">
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-sky-800 text-white shadow-md"><Phone size={22} /></div>
              <div><h2 className="text-base font-extrabold text-[#102e55]">Call Us</h2><a href="tel:6388639424" className="mt-1 block text-sm font-bold text-slate-700 hover:text-sky-700">63886 39424</a><p className="mt-1 text-xs text-slate-500">Call to confirm current service availability.</p></div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-sky-800 text-white shadow-md"><MapPin size={22} /></div>
              <div><h2 className="text-base font-extrabold text-[#102e55]">Service Base</h2><p className="mt-1 max-w-[260px] text-sm leading-6 text-slate-600">New SG Road, Gota<br />Ahmedabad, Gujarat 382481</p></div>
            </div>
            <div className="rounded-lg border border-sky-100 bg-sky-50 p-4">
              <h2 className="font-bold text-[#102e55]">Prefer WhatsApp?</h2>
              <p className="mt-1 text-sm text-slate-600">Send your AC issue and location directly.</p>
              <a href="https://wa.me/916388639424?text=Hello%20CoolCare%2C%20I%20need%20AC%20service%20in%20Ahmedabad." target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex rounded-md bg-[#0876b9] px-4 py-2 text-sm font-bold text-white">Chat on WhatsApp</a>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-lg font-extrabold text-[#102e55]">Send a Service Enquiry</h2>
            <p className="mb-5 mt-1 text-xs text-slate-500">Submitting opens WhatsApp with your details pre-filled. You must press Send in WhatsApp to deliver it.</p>
            <form onSubmit={handleSubmit} className="space-y-3">
              <div><label htmlFor="fullName" className="sr-only">Full Name</label><input id="fullName" name="name" type="text" placeholder="Full Name*" required maxLength={80} className="h-11 w-full rounded-md border border-slate-200 bg-white px-3 text-sm outline-none transition placeholder:text-slate-500 focus:border-sky-500 focus:ring-2 focus:ring-sky-100" /></div>
              <div><label htmlFor="phone" className="sr-only">Phone Number</label><input id="phone" name="phone" type="tel" placeholder="Phone Number*" required pattern="[0-9+\\-\\s()]{10,15}" className="h-11 w-full rounded-md border border-slate-200 bg-white px-3 text-sm outline-none transition placeholder:text-slate-500 focus:border-sky-500 focus:ring-2 focus:ring-sky-100" /></div>
              <div><label htmlFor="service" className="sr-only">Select Service</label><select id="service" name="service" required defaultValue="" className="h-11 w-full rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-600 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"><option value="" disabled>Select Service</option>{services.map((service) => <option key={service} value={service}>{service}</option>)}</select></div>
              <div><label htmlFor="message" className="sr-only">Message</label><textarea id="message" name="message" rows={4} required maxLength={1000} placeholder="Describe your AC issue and area in Ahmedabad*" className="w-full resize-none rounded-md border border-slate-200 bg-white px-3 py-3 text-sm outline-none transition placeholder:text-slate-500 focus:border-sky-500 focus:ring-2 focus:ring-sky-100" /></div>
              <label className="flex items-start gap-2 text-xs leading-5 text-slate-600">
                <input name="consent" type="checkbox" required className="mt-1 h-4 w-4 shrink-0 accent-[#0876b9]" />
                <span>I agree to share these enquiry details with CoolCare through WhatsApp. Read the <Link href="/privacy-policy" target="_blank" className="font-semibold text-sky-700 underline">Privacy Policy</Link>.</span>
              </label>
              <button type="submit" className="flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[#0876b9] text-sm font-bold text-white shadow-sm transition hover:bg-[#075b9c]"><Send size={16} />Continue to WhatsApp</button>
            </form>
          </div>

          <div className="space-y-3">
            <div className="flex items-start gap-3 rounded-md border border-slate-200 bg-white p-4 shadow-sm"><MapPin size={20} className="mt-0.5 shrink-0 text-emerald-600" /><div><h2 className="text-sm font-extrabold leading-5 text-[#102e55]">Gota, Ahmedabad</h2><p className="mt-1 text-xs text-slate-500">Service enquiries across Ahmedabad.</p></div></div>
            <div className="h-[340px] overflow-hidden rounded-md border border-slate-200 bg-slate-100 shadow-sm sm:h-[380px] lg:h-[390px]"><iframe title="CoolCare service base in Gota, Ahmedabad" src="https://www.google.com/maps?q=New+SG+Road,+Gota,+Ahmedabad,+Gujarat+382481&output=embed" width="100%" height="100%" style={{ border: 0 }} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /></div>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-r from-[#075b9c] to-[#087fbd] px-5 py-6 text-white sm:px-8">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-4 sm:flex-row">
          <div><h2 className="text-xl font-extrabold">Need AC Service Today?</h2><p className="mt-1 text-sm text-sky-100">Call CoolCare or send a WhatsApp enquiry.</p></div>
          <a href="tel:6388639424" className="inline-flex w-full items-center justify-center gap-2 rounded bg-white px-6 py-3 text-sm font-extrabold text-[#075b9c] shadow-sm transition hover:-translate-y-0.5 hover:bg-sky-50 sm:w-auto">Call CoolCare <ArrowRight size={17} /></a>
        </div>
      </section>
    </div>
  );
}
