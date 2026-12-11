
import {
  Snowflake,
  GraduationCap,
  ShieldCheck,
  Clock,
  CircleDollarSign,
  HeartHandshake,
  Users,
  CalendarCheck,
  UserRoundCheck,
  BadgeCheck,
} from "lucide-react";

const reasons = [
  {
    icon: Snowflake,
    title: "AC Service for Multiple Brands",
    description:
      "Contact us with your AC brand and model to discuss service options.",
  },
  {
    icon: GraduationCap,
    title: "Service Enquiries Made Clear",
    description:
      "Share your AC details and location so the service requirement can be understood.",
  },
  {
    icon: ShieldCheck,
    title: "Parts Options Explained",
    description:
      "We discuss suitable replacement options before proceeding with repairs.",
  },
  {
    icon: Clock,
    title: "Ahmedabad Service Coverage",
    description:
      "Contact us to confirm availability for your area.",
  },
  {
    icon: CircleDollarSign,
    title: "Pricing Discussed Before Work",
    description:
      "Ask for the applicable service charges before confirming work.",
  },
  {
    icon: HeartHandshake,
    title: "Customer-Focused Service",
    description:
      "Your comfort and trust keep us going.",
  },
];

const statistics = [
  {
    icon: Users,
    value: "Ahmedabad",
    label: "Service Area",
  },
  {
    icon: CalendarCheck,
    value: "Multiple",
    label: "AC service categories",
  },
  {
    icon: UserRoundCheck,
    value: "Call",
    label: "To confirm availability",
  },
  {
    icon: BadgeCheck,
    value: "Clear",
    label: "Service discussions",
  },
];

export default function WhyChooseUsPage() {
  return (
    <div className="overflow-hidden bg-white text-slate-800">

      {/* INTRODUCTION */}
      <section className="px-5 pb-5 pt-9 text-center sm:px-8 sm:pt-11">
        <h1 className="text-2xl font-extrabold tracking-tight text-[#092c59] sm:text-3xl">
          Why Choose CoolCare?
        </h1>

        <h2 className="mt-1 text-base font-bold text-[#0879ba] sm:text-lg">
          Your Comfort is Our Priority
        </h2>

        <p className="mx-auto mt-3 max-w-3xl text-xs leading-6 text-slate-600 sm:text-sm">
          We focus on understanding the AC issue, explaining service options and confirming availability before work begins.
        </p>
      </section>

      {/* MAIN THREE COLUMN LAYOUT */}
      <section className="mx-auto grid max-w-[1400px] grid-cols-1 gap-6 px-5 pb-9 sm:px-8 lg:grid-cols-[0.95fr_1.15fr_0.65fr] lg:gap-6">

        {/* LEFT: TECHNICIAN IMAGE */}
        <div className="relative min-h-[350px] overflow-hidden rounded-md bg-slate-100 sm:min-h-[430px] lg:min-h-[480px]">
          <img
            src="/ac-repair.jpg"
            alt="Professional AC service technician"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#092c59]/60 to-transparent p-5 pt-16">
            <span className="inline-block rounded bg-white/95 px-3 py-2 text-sm font-extrabold text-[#0879ba]">
              CoolCare AC Service
            </span>
          </div>
        </div>

        {/* MIDDLE: REASONS */}
        <div className="flex flex-col justify-center gap-5 py-2 sm:gap-6 lg:py-5">
          {reasons.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="flex items-center gap-4"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-sky-800 text-white shadow-md sm:h-14 sm:w-14">
                <Icon size={23} strokeWidth={2} />
              </div>

              <div>
                <h3 className="text-sm font-extrabold leading-snug text-[#102e55] sm:text-base">
                  {title}
                </h3>

                <p className="mt-1 text-xs leading-5 text-slate-600 sm:text-[13px]">
                  {description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* RIGHT: STATISTICS PANEL */}
        <aside className="flex flex-col justify-center bg-gradient-to-b from-[#087fbd] to-[#07518c] px-6 py-8 text-white shadow-sm sm:px-8 lg:py-7">

          <div className="mb-7 text-center">
            <h2 className="text-xl font-extrabold leading-tight sm:text-2xl">
              Your Comfort
              <br />
              Our Commitment
            </h2>
          </div>

          <div className="flex flex-col gap-7">
            {statistics.map(({ icon: Icon, value, label }) => (
              <div
                key={label}
                className="flex items-center gap-4"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-white/20 sm:h-14 sm:w-14">
                  <Icon size={25} strokeWidth={1.8} />
                </div>

                <div>
                  <h3 className="text-lg font-extrabold leading-tight sm:text-xl">
                    {value}
                  </h3>

                  <p className="mt-1 text-xs font-medium text-sky-100 sm:text-sm">
                    {label}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </aside>
      </section>
    </div>
  );
}
