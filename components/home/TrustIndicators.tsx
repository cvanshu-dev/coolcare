import { MapPin, Wrench, Sparkles, Wallet, ShieldCheck } from "lucide-react";

const trustItems = [
  { icon: MapPin, label: <>Ahmedabad<br />Service Enquiries</> },
  { icon: Wrench, label: <>AC Repair &amp;<br />Installation</> },
  { icon: Sparkles, label: <>AC Cleaning &amp;<br />Maintenance</> },
  { icon: Wallet, label: <>Discuss Charges<br />Before Work</> },
  { icon: ShieldCheck, label: <>Independent AC<br />Service Business</> },
];

export default function TrustIndicators() {
  return (
    <section className="trust-strip">
      {trustItems.map(({ icon: Icon, label }) => (
        <div className="trust-item" key={Icon.displayName ?? label.toString()}>
          <span className="round-icon">
            <Icon size={22} strokeWidth={2.1} />
          </span>
          <span>{label}</span>
        </div>
      ))}
    </section>
  );
}
