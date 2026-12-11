import { AirVent, Wrench, Sparkles, CalendarCheck } from "lucide-react";

const services = [
  { title: "AC Installation", image: "/ac-i.webp", icon: AirVent },
  { title: "AC Repair", image: "/ac-repair.webp", icon: Wrench },
  { title: "AC Cleaning", image: "/ac-clean.webp", icon: Sparkles },
  { title: "AMC Plans", image: "/ac.webp", icon: CalendarCheck },
];

export default function PopularServices() {
  return (
    <section className="popular-section" id="services">
      <div className="popular-top"><div><h2>AC Repair &amp; Maintenance Services in Ahmedabad</h2></div></div>
      <div className="service-grid">
        {services.map(({ title, image, icon: Icon }) => (
          <article className="service-card" key={title}>
            <div className="service-image-wrap"><img src={image} alt={title} /><span className="service-card-icon"><Icon size={19} /></span></div>
            <div className="service-card-content"><h3>{title}</h3></div>
          </article>
        ))}
      </div>
      <div className="all-services"><a href="/services" className="button button-outline">View All Services</a></div>
    </section>
  );
}
