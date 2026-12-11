import { MapPin, Wrench, Sparkles, Wallet, ShieldCheck } from "lucide-react";

const trustItems = [
  { id: "ahmedabad", icon: MapPin, label: <>Ahmedabad<br />Service Enquiries</> },
  { id: "repair", icon: Wrench, label: <>AC Repair &amp;<br />Installation</> },
  { id: "cleaning", icon: Sparkles, label: <>AC Cleaning &amp;<br />Maintenance</> },
  { id: "pricing", icon: Wallet, label: <>Discuss Charges<br />Before Work</> },
  { id: "independent", icon: ShieldCheck, label: <>Independent AC<br />Service Business</> },
];

export default function TrustIndicators() {
  return (
    <section className="trust-strip">
      {trustItems.map(({ id, icon: Icon, label }) => (
        <div className="trust-item" key={id}>
          <span className="round-icon">
            <Icon size={22} strokeWidth={2.1} />
          </span>
          <span>{label}</span>
        </div>
      ))}
    </section>
  );
}
