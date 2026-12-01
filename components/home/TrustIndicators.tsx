
import {
  Clock3,
  BadgeCheck,
  Settings,
  Wallet,
  ShieldCheck,
} from "lucide-react";

const trustItems = [
  {
    icon: Clock3,
    label: <>Fast Response<br />in Ahmedabad</>,
  },
  {
    icon: BadgeCheck,
    label: <>Trained & Certified<br />Technicians</>,
  },
  {
    icon: Settings,
    label: <>Genuine Spare<br />Parts</>,
  },
  {
    icon: Wallet,
    label: <>Affordable<br />Pricing</>,
  },
  {
    icon: ShieldCheck,
    label: <>Service for<br />All Major Brands</>,
  },
];

export default function TrustIndicators() {
  return (
    <section className="trust-strip">
      {trustItems.map(({ icon: Icon, label }, index) => (
        <div className="trust-item" key={index}>
          <span className="round-icon">
            <Icon size={22} strokeWidth={2.1} />
          </span>

          <span>{label}</span>
        </div>
      ))}
    </section>
  );
}
