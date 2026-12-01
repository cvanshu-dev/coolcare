
import {
  Users,
  Wrench,
  AirVent,
  Snowflake,
  Settings,
  Phone,
  ArrowRight,
} from "lucide-react";

const serviceTags = [
  { label: "Service", icon: Users },
  { label: "Repair", icon: Wrench },
  { label: "Installation", icon: AirVent },
  { label: "AMC", icon: Snowflake },
  { label: "Gas Filling", icon: Settings },
];

export default function HeroSection() {
  return (
    <section className="grid min-h-[405px] grid-cols-1 grid-rows-[auto_auto] overflow-hidden bg-[#f4f8fb] min-[641px]:grid-cols-[1fr_1.02fr] min-[641px]:grid-rows-1">

      {/* Hero content */}
      <div className="flex flex-col justify-center self-center px-[22px] py-[38px] min-[641px]:px-7 min-[641px]:py-[58px] min-[641px]:pr-7 min-[901px]:py-[58px] min-[901px]:pl-[max(30px,calc((100vw-1200px)/2))]">

        <h1 className="mb-[10px] mt-[14px] font-[var(--font-poppins)] text-[37px] font-extrabold leading-[1.12] tracking-[-1.6px] text-[#092d58] min-[641px]:text-[36px] min-[901px]:text-[clamp(34px,3.4vw,48px)]">
          Keep Your Home
          <br />
          Cool &amp; Comfortable
        </h1>

        <h2 className="mb-3 text-[18px] font-bold text-[#07558d]">
          Professional AC Service in Ahmedabad
        </h2>

        <p className="m-0 max-w-[490px] text-[14px] leading-[1.7] text-[#526274]">
          Expert care for Daikin and all major AC brands.
          Installation, repair, cleaning, AMC and more —
          at your doorstep.
        </p>

        {/* Service tags */}
        <div className="my-[23px] mb-[25px] flex flex-wrap gap-[14px]">
          {serviceTags.map(({ label, icon: Icon }) => (
            <span
              key={label}
              className="inline-flex items-center gap-[5px] text-[11px] font-bold text-[#28445f]"
            >
              <Icon
                size={14}
                strokeWidth={2}
                className="shrink-0 text-[#0876b9]"
              />
              {label}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap gap-[10px]">
          <a
            href="/contact"
            className="inline-flex min-h-[43px] items-center justify-center gap-[9px] rounded-[5px] bg-[#0876b9] px-[18px] text-[12px] font-bold text-white shadow-[0_5px_14px_#0876b92b] transition duration-200 hover:-translate-y-px hover:bg-[#064d80]"
          >
            Book a Service
            <ArrowRight size={16} />
          </a>

          <a
            href="tel:6388639424"
            className="inline-flex min-h-[43px] items-center justify-center gap-[9px] rounded-[5px] border border-[#9abbd1] bg-white px-[18px] text-[12px] font-bold text-[#07558d] transition duration-200 hover:border-[#0876b9] hover:bg-[#f1f8fc]"
          >
            <Phone size={16} />
            Call Now: 63886 39424
          </a>
        </div>
      </div>

      {/* Hero image */}
      <div className="relative min-h-[270px] overflow-hidden bg-[linear-gradient(135deg,#e5f3fa,#b9dced_55%,#eaf5fa)] min-[641px]:min-h-[405px]">
        <img
          src="/ac-repair.jpg"
          alt="Professional AC technician providing air conditioning service"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute bottom-[28px] right-[8%] font-[var(--font-poppins)] text-[19px] leading-[1.15] text-[#092d58]">
          Better Air
          <br />
          <strong className="text-[23px]">
            Happier Living
          </strong>
        </div>
      </div>
    </section>
  );
}
