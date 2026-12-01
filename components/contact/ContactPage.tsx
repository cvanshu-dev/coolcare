
"use client";

import {
  Phone,
  MapPin,
  Mail,
  Clock,
  Send,
  ArrowRight,
} from "lucide-react";

const services = [
  "AC Installation",
  "AC Repair",
  "AC Cleaning",
  "AMC Plans",
  "Gas Filling",
  "Spare Parts Replacement",
];

export default function ContactPage() {
  return (
    <div className="bg-white text-slate-800">

      {/* CONTACT INTRO */}
      <section className="bg-gradient-to-r from-white to-sky-50">
        <div className="mx-auto max-w-[1400px] px-5 pb-7 pt-10 sm:px-8 lg:pt-12">
          <h1 className="text-3xl font-extrabold tracking-tight text-[#092c59] sm:text-4xl">
            Contact Us
          </h1>

          <p className="mt-2 text-base font-bold text-[#0879ba] sm:text-lg">
            We're Here to Help
          </p>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
            Get in touch with us for any service inquiries, bookings or
            support. Our team is ready to assist you.
          </p>
        </div>
      </section>

      {/* MAIN CONTACT AREA */}
      <section className="mx-auto max-w-[1400px] px-5 py-9 sm:px-8 lg:py-12">

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[0.85fr_1fr_1.05fr] lg:gap-7">

          {/* LEFT: CONTACT DETAILS */}
          <div className="space-y-8">

            {/* PHONE */}
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-sky-800 text-white shadow-md">
                <Phone size={22} />
              </div>

              <div>
                <h3 className="text-base font-extrabold text-[#102e55]">
                  Call Us
                </h3>

                <a
                  href="tel:6388639424"
                  className="mt-1 block text-sm font-bold text-slate-700 hover:text-sky-700"
                >
                  63886 39424
                </a>

                <p className="mt-1 text-xs text-slate-500">
                  Mon - Sat: 9:00 AM - 8:00 PM
                </p>
              </div>
            </div>

            {/* ADDRESS */}
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-sky-800 text-white shadow-md">
                <MapPin size={22} />
              </div>

              <div>
                <h3 className="text-base font-extrabold text-[#102e55]">
                  Our Address
                </h3>

                <p className="mt-1 max-w-[260px] text-sm leading-6 text-slate-600">
                  New SG Road, Gota
                  <br />
                  Ahmedabad, 382481
                </p>
              </div>
            </div>

            {/* EMAIL */}
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-sky-800 text-white shadow-md">
                <Mail size={22} />
              </div>

              <div>
                <h3 className="text-base font-extrabold text-[#102e55]">
                  Email Us
                </h3>

                <a
                  href="mailto:support@coolcareacservice.in"
                  className="mt-1 block break-all text-sm text-slate-600 hover:text-sky-700"
                >
                  support@coolcareacservice.in
                </a>

                <p className="mt-1 text-xs text-slate-500">
                  For inquiries & support
                </p>
              </div>
            </div>

          </div>

          {/* MIDDLE: CONTACT FORM */}
          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm sm:p-6">

            <h2 className="text-lg font-extrabold text-[#102e55]">
              Send Us a Message
            </h2>

            <p className="mb-5 mt-1 text-xs text-slate-500">
              Fill in the details below and we'll get back to you shortly.
            </p>

            <form className="space-y-3">

              <div>
                <label
                  htmlFor="fullName"
                  className="sr-only"
                >
                  Full Name
                </label>

                <input
                  id="fullName"
                  name="name"
                  type="text"
                  placeholder="Full Name*"
                  required
                  className="h-11 w-full rounded-md border border-slate-200 bg-white px-3 text-sm outline-none transition placeholder:text-slate-500 focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="sr-only"
                >
                  Phone Number
                </label>

                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="Phone Number*"
                  required
                  pattern="[0-9+\-\s()]{10,15}"
                  className="h-11 w-full rounded-md border border-slate-200 bg-white px-3 text-sm outline-none transition placeholder:text-slate-500 focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                />
              </div>

              <div>
                <label
                  htmlFor="service"
                  className="sr-only"
                >
                  Select Service
                </label>

                <select
                  id="service"
                  name="service"
                  required
                  defaultValue=""
                  className="h-11 w-full rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-600 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                >
                  <option value="" disabled>
                    Select Service
                  </option>

                  {services.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="sr-only"
                >
                  Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Message*"
                  className="w-full resize-none rounded-md border border-slate-200 bg-white px-3 py-3 text-sm outline-none transition placeholder:text-slate-500 focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                />
              </div>

              <button
                type="submit"
                className="flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[#0876b9] text-sm font-bold text-white shadow-sm transition hover:bg-[#075b9c]"
              >
                <Send size={16} />
                Submit Request
              </button>

            </form>
          </div>

          {/* RIGHT: LOCATION AND MAP */}
          <div className="space-y-3">

            <div className="flex items-start gap-3 rounded-md border border-slate-200 bg-white p-4 shadow-sm">
              <MapPin
                size={20}
                className="mt-0.5 shrink-0 text-emerald-600"
              />

              <div>
                <h3 className="text-sm font-extrabold leading-5 text-[#102e55]">
                  New SG Road, Gota
                  Ahmedabad, 382481
                </h3>
              </div>
            </div>

            <div className="h-[340px] overflow-hidden rounded-md border border-slate-200 bg-slate-100 shadow-sm sm:h-[380px] lg:h-[390px]">
              <iframe
                title="CoolCare AC Service Location"
                src="https://www.google.com/maps?q=Divya+Prakash+Complex+6A,+Prahlad+Nagar,+Ahmedabad,+Gujarat+380015&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

          </div>
        </div>
      </section>

      {/* OPTIONAL CONTACT CTA */}
      <section className="bg-gradient-to-r from-[#075b9c] to-[#087fbd] px-5 py-6 text-white sm:px-8">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-4 sm:flex-row">
          <div>
            <h2 className="text-xl font-extrabold">
              Need AC Service Today?
            </h2>
            <p className="mt-1 text-sm text-sky-100">
              Our team is ready to help you.
            </p>
          </div>

          <a
  href="/contact"
  style={{
    backgroundColor: "#ffffff",
    color: "#075b9c",
  }}
  className="inline-flex w-full items-center justify-center gap-2 rounded px-6 py-3 text-sm font-extrabold shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-sky-50 sm:w-auto"
>
  <span style={{ color: "#075b9c" }}>Book a Service</span>
  <ArrowRight size={17} color="#075b9c" />
</a>
        </div>
      </section>

    </div>
  );
}
