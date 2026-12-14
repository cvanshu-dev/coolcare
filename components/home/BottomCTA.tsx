import { AirVent, Phone } from "lucide-react";

export default function BottomCTA() {
  return (
    <section className="bottom-cta" id="contact">
      <div className="cta-icon">
        <AirVent size={30} />
      </div>
      <div>
        <h2>Need AC Service in Ahmedabad?</h2>
        <p>Call to discuss your AC issue and confirm service availability.</p>
      </div>
      <a href="tel:7317427056" className="button button-light">
        <Phone size={16} />
        Call Now: 7317427056
      </a>
    </section>
  );
}
