
import { AirVent, Phone } from "lucide-react";

export default function BottomCTA() {
  return (
    <section className="bottom-cta" id="contact">

      <div className="cta-icon">
        <AirVent size={30} />
      </div>

      <div>
        <h2>Need AC Service Today?</h2>

        <p>
          Quick booking. Expert technicians. Genuine solutions.
        </p>
      </div>

      <a
        href="tel:6388639424"
        className="button button-light"
      >
        <Phone size={16} />
        Call Now: 63886 39424
      </a>

    </section>
  );
}
