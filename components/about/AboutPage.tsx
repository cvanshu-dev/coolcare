
import {
  Users,
  Award,
  ShieldCheck,
  Clock3,
  BadgeCheck,
  Target,
  Eye,
  HandHeart,
  ArrowRight,
  Wrench,
} from "lucide-react";

const values = [
  { icon: Users, title: "Customer", subtitle: "Satisfaction" },
  { icon: Award, title: "Skilled", subtitle: "Technicians" },
  { icon: ShieldCheck, title: "Quality", subtitle: "Workmanship" },
  { icon: Clock3, title: "On-Time", subtitle: "Service" },
  { icon: BadgeCheck, title: "Transparent", subtitle: "Pricing" },
];

const brands = [
  { name: "DAIKIN", style: "italic font-black text-sky-700" },
  { name: "LG", style: "font-black text-rose-700" },
  { name: "VOLTAS", style: "italic font-black text-blue-800" },
  { name: "SAMSUNG", style: "font-black text-slate-800" },
  { name: "HITACHI", style: "font-black text-red-700" },
  { name: "Panasonic", style: "font-bold text-blue-800" },
  { name: "Haier", style: "font-bold text-sky-700" },
  { name: "O GENERAL", style: "font-black text-red-700" },
  { name: "BLUE STAR", style: "font-black text-blue-800" },
  { name: "MITSUBISHI ELECTRIC", style: "font-black text-slate-800 text-sm" },
];

export default function AboutPage() {
  return (
    <div className="overflow-hidden bg-white text-slate-800">

      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-white via-white to-sky-50">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:min-h-[365px] lg:grid-cols-[1.15fr_0.85fr]">

          <div className="flex flex-col justify-center px-6 py-12 sm:px-10 lg:py-14 lg:pl-[max(40px,calc((100vw-1240px)/2))] lg:pr-10">
            <span className="mb-3 hidden text-xs font-bold uppercase tracking-[2px] text-sky-700">
              About CoolCare
            </span>

            <h1 className="mb-3 text-3xl font-extrabold leading-tight tracking-tight text-[#092c59] sm:text-4xl">
              About CoolCare AC Service
            </h1>

            <h2 className="mb-5 text-lg font-bold leading-snug text-[#0879ba] sm:text-xl">
              Your Trusted AC Service Partner in Ahmedabad
            </h2>

            <p className="max-w-[590px] text-sm leading-7 text-slate-600 sm:text-[15px]">
              At CoolCare AC Service, we are passionate about keeping your
              spaces cool, comfortable and healthy. We specialize in{" "}
              <strong className="text-slate-800">Daikin AC service</strong>{" "}
              and also provide expert service and repair for all major AC
              brands. With a team of skilled technicians and a customer-first
              approach, we ensure high-quality service, transparent pricing
              and complete satisfaction.
            </p>
          </div>

          <div className="relative min-h-[260px] overflow-hidden bg-slate-100 sm:min-h-[340px] lg:min-h-[365px]">
            <img
              src="/ac.png"
              alt="Professional technician at work"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />

            <div className="absolute bottom-5 right-0 rounded-l-md bg-white px-5 py-3 shadow-lg">
              <span className="block text-lg font-extrabold text-sky-700">
                Expert Care
              </span>
              <strong className="text-sm text-slate-700">
                for a Cooler Tomorrow
              </strong>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST INDICATORS */}
      <section className="mx-auto grid max-w-[1320px] grid-cols-3 gap-x-3 gap-y-7 px-4 py-8 sm:grid-cols-5 sm:gap-5 sm:px-8">
        {values.map(({ icon: Icon, title, subtitle }) => (
          <div
            key={title}
            className="flex flex-col items-center gap-3 text-center"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-sky-800 text-white shadow-md sm:h-16 sm:w-16">
              <Icon size={25} strokeWidth={2} />
            </div>

            <p className="text-xs font-bold leading-5 text-slate-700 sm:text-sm">
              {title}
              <br />
              {subtitle}
            </p>
          </div>
        ))}
      </section>

      {/* MISSION AND VISION */}
      <section className="mx-auto grid max-w-[1320px] grid-cols-1 px-0 sm:px-5 lg:grid-cols-2">

        {/* DAIKIN IMAGE */}
        <div className="relative min-h-[280px] overflow-hidden bg-slate-100 sm:min-h-[365px]">
          <img
            src="ac-repair.jpg"
            alt="Air conditioning equipment and technician"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute bottom-4 left-1/2 flex min-w-[245px] -translate-x-1/2 items-center justify-center gap-3 bg-white/95 px-6 py-3 shadow-lg">
            <span className="text-4xl font-black text-sky-600">◢</span>
            <div>
              <strong className="block text-2xl font-black italic tracking-tight text-sky-700">
                DAIKIN
              </strong>
              <span className="text-[10px] tracking-widest text-slate-500">
                Perfecting the Air
              </span>
            </div>
          </div>
        </div>

        {/* MISSION / VISION */}
        <div className="flex flex-col justify-center gap-8 bg-sky-50 px-6 py-10 sm:px-9 lg:px-10">
          <article className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-sky-800 text-white shadow-md">
              <Target size={27} />
            </div>

            <div>
              <h3 className="mb-2 text-xl font-extrabold text-[#102e55]">
                Our Mission
              </h3>
              <p className="max-w-[460px] text-sm leading-6 text-slate-600">
                To provide reliable, affordable and professional AC service
                with a focus on quality, integrity and customer satisfaction.
              </p>
            </div>
          </article>

          <article className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-sky-800 text-white shadow-md">
              <Eye size={27} />
            </div>

            <div>
              <h3 className="mb-2 text-xl font-extrabold text-[#102e55]">
                Our Vision
              </h3>
              <p className="max-w-[460px] text-sm leading-6 text-slate-600">
                To be the most trusted AC service provider in Ahmedabad,
                known for excellence, reliability and long-term customer
                relationships.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* BRANDS */}
      <section className="mx-auto max-w-[1320px] px-4 py-9 sm:px-7">
        <h2 className="mb-6 text-center text-xl font-extrabold text-[#102e55] sm:text-2xl">
          We Service Multiple AC Brands
        </h2>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5 sm:gap-3">
          {brands.map((brand) => (
            <div
              key={brand.name}
              className="flex h-[62px] items-center justify-center rounded border border-slate-200 bg-white px-2 text-center transition duration-200 hover:-translate-y-1 hover:border-sky-400 hover:shadow-md"
            >
              <span className={brand.style}>{brand.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="bg-gradient-to-r from-[#075b9c] to-[#087fbd] px-5 py-6 text-white sm:px-10">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-5 sm:flex-row">

          <div className="flex items-center gap-4">
            <div className="relative flex h-14 w-14 shrink-0 items-center justify-center">
              <HandHeart size={39} />
              <Wrench className="absolute right-0 top-0" size={19} />
            </div>

            <div>
              <h2 className="text-lg font-extrabold leading-snug">
                Reliable Service for Every Brand.
              </h2>
              <p className="mt-1 text-sm text-sky-100">
                Special Expertise in Daikin.
              </p>
            </div>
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
