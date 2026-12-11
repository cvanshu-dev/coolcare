
import {
  AirVent,
  Wrench,
  Sparkles,
  CalendarCheck,
  Gauge,
  Settings,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    title: "AC Installation",
    href: "/services/ac-installation",
    description:
      "Discuss installation requirements, equipment details and site conditions before arranging a visit.",
    image:
      "/ac-i.webp",
    icon: AirVent,
  },
  {
    title: "AC Repair",
    href: "/services/ac-repair",
    description:
      "Describe the symptoms and equipment details so the issue can be assessed and service options discussed.",
    image:
      "https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=700&q=85",
    icon: Wrench,
  },
  {
    title: "AC Cleaning",
    href: "/services/ac-cleaning",
    description:
      "Enquire about cleaning options based on your air-conditioner type and its current condition.",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=700&q=85",
    icon: Sparkles,
  },
  {
    title: "AMC Plans",
    href: "/services/ac-maintenance",
    description:
      "Ask about available maintenance plans and confirm visit frequency, inclusions and terms.",
    image:
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=700&q=85",
    icon: CalendarCheck,
  },
  {
    title: "Gas Filling",
    href: "/contact",
    description:
      "Refrigerant requirements depend on the AC type and diagnosis. Contact us to discuss an assessment and quote.",
    image:
      "https://images.unsplash.com/photo-1631545806609-2c1d4b2c1c7e?auto=format&fit=crop&w=700&q=85",
    icon: Gauge,
  },
  {
    title: "Spare Parts Replacement",
    href: "/contact",
    description:
      "Discuss replacement options after the equipment and part compatibility have been checked.",
    image:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=700&q=85",
    icon: Settings,
  },
];

export default function ServicesPage() {
  return (
    <div className="overflow-hidden bg-white text-slate-800">

      {/* INTRODUCTION */}
      <section className="bg-gradient-to-r from-white via-white to-sky-50">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center lg:min-h-[245px] lg:grid-cols-[1.3fr_0.7fr]">

          <div className="px-5 py-10 sm:px-10 lg:py-12">
            <h1 className="mb-2 text-3xl font-extrabold tracking-tight text-[#092c59] sm:text-4xl">
              Our AC Services
            </h1>

            <h2 className="mb-4 text-lg font-bold text-[#0879ba] sm:text-xl">
              Complete AC Service Solutions in Ahmedabad
            </h2>

            <p className="max-w-[700px] text-sm leading-6 text-slate-600 sm:text-[15px]">
              Contact Daikin about AC repair, installation, cleaning and
              maintenance enquiries in Ahmedabad. Service availability, scope
              and charges are confirmed for each requirement before work begins.
            </p>
          </div>

          <div className="relative hidden h-full min-h-[245px] overflow-hidden lg:block">
            <img
              src="/ac.webp"
              alt="Air conditioning unit"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent" />

            <div className="absolute right-5 top-1/2 -translate-y-1/2 rounded-lg bg-white/90 px-5 py-4 shadow-lg">
              <p className="text-xl font-extrabold leading-tight text-[#075b9c]">
                Cool
                <br />
                Comfort
                <br />
                Always
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE CARDS */}
      <section className="mx-auto max-w-[1400px] px-4 pb-10 pt-5 sm:px-7">

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.title}
                className="group relative overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                {/* IMAGE */}
                <div className="relative h-[175px] overflow-hidden sm:h-[185px]">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent" />
                </div>

                {/* ICON */}
                <div className="relative z-10 -mt-7 ml-5 flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-sky-500 to-sky-800 text-white shadow-md">
                  <Icon size={24} strokeWidth={2} />
                </div>

                {/* CONTENT */}
                <div className="px-5 pb-5 pt-1">
                  <h3 className="mb-2 text-base font-extrabold text-[#102e55]">
                    {service.title}
                  </h3>

                  <p className="min-h-[66px] text-[13px] leading-5 text-slate-600">
                    {service.description}
                  </p>

                  <a
                    href={service.href}
                    className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#0879ba] transition hover:gap-3 hover:text-[#075b9c]"
                  >
                    Learn More
                    <ArrowRight size={16} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="bg-gradient-to-r from-[#075b9c] to-[#087fbd] px-5 py-6 text-white sm:px-10">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-5 sm:flex-row">

          <div>
            <h2 className="text-xl font-extrabold sm:text-2xl">
              Need Expert AC Service?
            </h2>
            <p className="mt-1 text-sm text-sky-100">
              Get professional support for your AC.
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
